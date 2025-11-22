"use client";

import { useCallback, useEffect, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Upload, FileText, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnalysisResults } from "@/components/analysis-results";
import { PreprocessingInfo } from "@/components/preprocessing-info";

interface UploadState {
  id: string | null;
  file: File | null;
  uploading: boolean;
  progress: number;
  error: boolean;
  objectUrl?: string;
  week: number;
}

interface PreprocessingInfo {
  warnings: string[] | null;
  rows_processed: number;
  columns_original: number;
  columns_after_preprocessing: number;
}

interface AnalysisData {
  success: boolean;
  week: number;
  preprocessing?: PreprocessingInfo;
  summary: {
    total_students: number;
    high_risk: number;
    medium_risk: number;
    low_risk: number;
    high_risk_percentage: number;
  };
  students: Array<{
    student_id: number;
    prediction: "Aprovado" | "Reprovado";
    probability: number;
    risk_level: "baixo" | "médio" | "alto";
  }>;
}

export function RiskAnalysisUploader() {
  const [uploadState, setUploadState] = useState<UploadState>({
    error: false,
    file: null,
    id: null,
    uploading: false,
    progress: 0,
    objectUrl: undefined,
    week: 4,
  });

  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [preprocessingInfo, setPreprocessingInfo] =
    useState<PreprocessingInfo | null>(null);
  const [showResults, setShowResults] = useState(false);

  const uploadFile = useCallback(async (file: File, week: number) => {
    setUploadState((prev) => ({
      ...prev,
      uploading: true,
      progress: 0,
      error: false,
    }));

    try {
      // Criar URL temporária para o arquivo
      const objectUrl = URL.createObjectURL(file);

      setUploadState((prev) => ({
        ...prev,
        progress: 25,
        objectUrl: objectUrl,
      }));

      // Preparar FormData
      const formData = new FormData();
      formData.append("file", file);
      formData.append("week", week.toString());

      setUploadState((prev) => ({
        ...prev,
        progress: 50,
      }));

      // Enviar para API
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      setUploadState((prev) => ({
        ...prev,
        progress: 75,
      }));

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error en el análisis");
      }

      const result = await response.json();

      setUploadState((prev) => ({
        ...prev,
        progress: 100,
        uploading: false,
      }));

      // Almacenar dados del análisis y pré-processamento
      setAnalysisData(result.data);
      setPreprocessingInfo(result.preprocessing || null);
      setShowResults(true);

      // Mostrar mensagem sobre pré-processamento se houver warnings
      if (
        result.preprocessing?.warnings &&
        result.preprocessing.warnings.length > 0
      ) {
        toast.success("Análisis completado con ajustes automáticos!", {
          description: `Se aplicaron ${result.preprocessing.warnings.length} ajustes al archivo.`,
        });
      } else {
        toast.success("Análisis completado exitosamente!");
      }
    } catch (error) {
      console.error("Error en el análisis:", error);
      toast.error(
        error instanceof Error ? error.message : "Error en el análisis"
      );

      setUploadState((prev) => ({
        ...prev,
        uploading: false,
        progress: 0,
        error: true,
      }));
    }
  }, []);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];

        // Limpar URL anterior
        if (
          uploadState.objectUrl &&
          !uploadState.objectUrl.startsWith("http")
        ) {
          URL.revokeObjectURL(uploadState.objectUrl);
        }

        setUploadState({
          file: file,
          uploading: false,
          progress: 0,
          objectUrl: URL.createObjectURL(file),
          error: false,
          id: uuidv4(),
          week: uploadState.week,
        });

        setShowResults(false);
        setAnalysisData(null);
        setPreprocessingInfo(null);
      }
    },
    [uploadState.objectUrl, uploadState.week]
  );

  const handleAnalyze = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (uploadState.file) {
      uploadFile(uploadState.file, uploadState.week);
    }
  };

  const handleRemoveFile = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (uploadState.objectUrl && !uploadState.objectUrl.startsWith("http")) {
      URL.revokeObjectURL(uploadState.objectUrl);
    }

    setUploadState({
      file: null,
      uploading: false,
      progress: 0,
      objectUrl: undefined,
      error: false,
      id: null,
      week: uploadState.week,
    });

    setShowResults(false);
    setAnalysisData(null);
    setPreprocessingInfo(null);
    toast.success("Archivo eliminado");
  };

  const handleWeekChange = (week: string) => {
    setUploadState((prev) => ({
      ...prev,
      week: parseInt(week),
    }));
  };

  function rejectedFiles(fileRejection: FileRejection[]) {
    if (fileRejection.length) {
      const tooManyFiles = fileRejection.find(
        (rejection) => rejection.errors[0].code === "too-many-files"
      );

      const fileSizeToBig = fileRejection.find(
        (rejection) => rejection.errors[0].code === "file-too-large"
      );

      const invalidFileType = fileRejection.find(
        (rejection) => rejection.errors[0].code === "file-invalid-type"
      );

      if (fileSizeToBig) {
        toast.error("El archivo excede el límite de 10MB");
      }

      if (tooManyFiles) {
        toast.error("Seleccione solo un archivo a la vez");
      }

      if (invalidFileType) {
        toast.error("Formato no soportado. Use .xlsx, .xls, .csv o .ods");
      }
    }
  }

  // Limpeza automática de URLs de objeto
  useEffect(() => {
    return () => {
      if (uploadState.objectUrl && !uploadState.objectUrl.startsWith("http")) {
        URL.revokeObjectURL(uploadState.objectUrl);
      }
    };
  }, [uploadState.objectUrl]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "application/vnd.ms-excel": [".xls"],
      "text/csv": [".csv"],
      "application/vnd.oasis.opendocument.spreadsheet": [".ods"],
    },
    maxFiles: 1,
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
    onDropRejected: rejectedFiles,
    disabled: uploadState.uploading,
  });

  const renderUploadArea = () => {
    if (uploadState.uploading) {
      // Determinar a etapa atual baseada no progresso
      const getProcessingStep = (progress: number) => {
        if (progress < 25) return "Carregando arquivo...";
        if (progress < 50) return "Pré-processando dados...";
        if (progress < 75) return "Aplicando modelo de IA...";
        return "Finalizando análise...";
      };

      return (
        <div className="flex flex-col items-center justify-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <div className="text-center">
            <p className="text-sm font-medium">Analizando archivo...</p>
            <p className="text-xs text-muted-foreground">
              {getProcessingStep(uploadState.progress)}
            </p>
            <p className="text-xs font-semibold text-primary mt-1">
              {uploadState.progress}% completado
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-primary transition-all duration-300 ease-out"
                style={{ width: `${uploadState.progress}%` }}
              />
            </div>
          </div>
          <div className="text-xs text-center text-muted-foreground max-w-xs">
            <p>✨ Aplicando 6 etapas de pré-processamento automático</p>
          </div>
        </div>
      );
    }

    if (uploadState.error) {
      return (
        <div className="flex flex-col items-center justify-center space-y-4">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <div className="text-center">
            <p className="text-sm font-medium text-red-600">
              Error en el análisis
            </p>
            <p className="text-xs text-muted-foreground">
              Intente nuevamente con un archivo válido
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleRemoveFile}>
            Intentar nuevamente
          </Button>
        </div>
      );
    }

    if (uploadState.objectUrl) {
      return (
        <div className="flex flex-col items-center justify-center space-y-4">
          <FileText className="h-8 w-8 text-green-500" />
          <div className="text-center">
            <p className="text-sm font-medium">{uploadState.file?.name}</p>
            <p className="text-xs text-muted-foreground">
              {uploadState.file?.size &&
                (uploadState.file.size / 1024 / 1024).toFixed(2)}{" "}
              MB
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleAnalyze}
              disabled={uploadState.uploading}
              size="sm"
              className="flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              Analizar Riesgo
            </Button>
            <Button variant="outline" size="sm" onClick={handleRemoveFile}>
              Eliminar
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center space-y-4">
        <Upload className="h-8 w-8 text-muted-foreground" />
        <div className="text-center">
          <p className="text-sm font-medium">
            {isDragActive
              ? "Suelte el archivo aquí..."
              : "Arrastre y suelte un archivo aquí"}
          </p>
          <p className="text-xs text-muted-foreground">
            o haga clic para seleccionar
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Soporta: .xlsx, .xls, .csv, .ods (máx. 10MB)
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Configuración de la Semana */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Configuración del Análisis
            </h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Semana del Semestre</label>
              <Select
                value={uploadState.week.toString()}
                onValueChange={handleWeekChange}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Seleccione la semana" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">Semana 4</SelectItem>
                  <SelectItem value="8">Semana 8</SelectItem>
                  <SelectItem value="12">Semana 12</SelectItem>
                  <SelectItem value="15">Semana 15</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <p className="text-xs text-muted-foreground">
              Seleccione la semana del semestre para el análisis. Diferentes
              semanas tienen diferente información disponible para la
              predicción.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Área de Upload */}
      <Card
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed transition-colors duration-200 ease-in-out w-full h-64",
          isDragActive
            ? "border-primary bg-primary/10 border-solid"
            : "border-border hover:border-primary"
        )}
      >
        <CardContent className="flex items-center justify-center h-full w-full p-4">
          <input {...getInputProps()} />
          {renderUploadArea()}
        </CardContent>
      </Card>

      {/* Informações de Pré-processamento */}
      {showResults && preprocessingInfo && (
        <>
          <Separator />
          <PreprocessingInfo preprocessing={preprocessingInfo} />
        </>
      )}

      {/* Resultados da Análise */}
      {showResults && analysisData && (
        <>
          <Separator />
          <AnalysisResults
            data={analysisData}
            fileName={uploadState.file?.name || "Arquivo"}
          />
        </>
      )}
    </div>
  );
}
