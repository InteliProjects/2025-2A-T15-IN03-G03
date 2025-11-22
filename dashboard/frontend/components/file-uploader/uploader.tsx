"use client";

import { useCallback, useEffect, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import {
  RenderEmptyState,
  RenderErrorState,
  RenderUploadedState,
  RenderUploadingState,
} from "@/components/file-uploader/render-state";
import { cn } from "@/lib/utils";

interface UploaderState {
  id: string | null;
  file: File | null;
  uploading: boolean;
  progress: number;
  isDeleting: boolean;
  error: boolean;
  objectUrl?: string;
  fileType: "spreadsheet";
}

interface iAppProps {
  onChange?: (value: string) => void;
  apiEndpoint?: string; // URL da API para onde enviar o arquivo
}

export function Uploader({ onChange, apiEndpoint }: iAppProps) {
  const [fileState, setFileState] = useState<UploaderState>({
    error: false,
    file: null,
    id: null,
    uploading: false,
    progress: 0,
    isDeleting: false,
    fileType: "spreadsheet",
    objectUrl: undefined,
  });

  const uploadFile = useCallback(
    async (file: File) => {
      setFileState((prev) => ({
        ...prev,
        uploading: true,
        progress: 0,
      }));

      try {
        // Criar URL temporária para o arquivo
        const objectUrl = URL.createObjectURL(file);

        setFileState((prev) => ({
          ...prev,
          progress: 50,
          objectUrl: objectUrl,
        }));

        // Enviar para API se endpoint foi fornecido
        if (apiEndpoint) {
          const formData = new FormData();
          formData.append("file", file);

          const response = await fetch(apiEndpoint, {
            method: "POST",
            body: formData,
          });

          if (!response.ok) {
            toast("Error al enviar archivo a la API");
          }
        }

        setFileState((prev) => ({
          ...prev,
          progress: 100,
          uploading: false,
        }));

        onChange?.(file.name);
        toast.success("Hoja de cálculo cargada exitosamente");
      } catch (error) {
        console.error("Error al procesar archivo:", error);
        toast.error("Error al procesar hoja de cálculo");

        setFileState((prev) => ({
          ...prev,
          uploading: false,
          progress: 0,
          error: true,
        }));
      }
    },
    [apiEndpoint, onChange]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];

        if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
          URL.revokeObjectURL(fileState.objectUrl);
        }
        setFileState({
          file: file,
          uploading: false,
          progress: 0,
          objectUrl: URL.createObjectURL(file),
          error: false,
          id: uuidv4(),
          isDeleting: false,
          fileType: "spreadsheet",
        });

        uploadFile(file);
      }
    },
    [fileState.objectUrl, uploadFile]
  );

  function handleRemoveFile() {
    if (fileState.isDeleting || !fileState.objectUrl) return;

    try {
      setFileState((prev) => ({
        ...prev,
        isDeleting: true,
      }));

      // Limpar URL do objeto para liberar memória
      if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
        URL.revokeObjectURL(fileState.objectUrl);
      }

      onChange?.("");

      setFileState(() => ({
        file: null,
        uploading: false,
        progress: 0,
        objectUrl: undefined,
        error: false,
        fileType: "spreadsheet",
        id: null,
        isDeleting: false,
      }));

      toast.success("Hoja de cálculo eliminada exitosamente");
    } catch {
      toast.error("Error al eliminar hoja de cálculo. Intenta de nuevo");

      setFileState((prev) => ({
        ...prev,
        isDeleting: false,
        error: true,
      }));
    }
  }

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
        toast.error("El tamaño de la hoja de cálculo excede el límite de 10MB");
      }

      if (tooManyFiles) {
        toast.error("Selecciona solo una hoja de cálculo a la vez");
      }

      if (invalidFileType) {
        toast.error("Formato no soportado. Usa .xlsx, .xls, .csv o .ods");
      }
    }
  }

  function renderContent() {
    if (fileState.uploading) {
      return (
        <RenderUploadingState
          file={fileState.file as File}
          progress={fileState.progress}
        />
      );
    }

    if (fileState.error) {
      return <RenderErrorState />;
    }

    if (fileState.objectUrl) {
      return (
        <RenderUploadedState
          handleRemoveFile={handleRemoveFile}
          isDeleting={fileState.isDeleting}
        />
      );
    }

    return <RenderEmptyState isDragActive={isDragActive} />;
  }

  // Limpeza automática de URLs de objeto
  useEffect(() => {
    return () => {
      if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
        URL.revokeObjectURL(fileState.objectUrl);
      }
    };
  }, [fileState.objectUrl]);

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
    disabled: fileState.uploading || !!fileState.objectUrl,
  });
  return (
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
        {renderContent()}
      </CardContent>
    </Card>
  );
}
