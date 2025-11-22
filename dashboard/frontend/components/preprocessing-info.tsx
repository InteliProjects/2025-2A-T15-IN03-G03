"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  Database,
  FileSpreadsheet,
} from "lucide-react";

interface PreprocessingInfoProps {
  preprocessing: {
    warnings: string[] | null;
    rows_processed: number;
    columns_original: number;
    columns_after_preprocessing: number;
  };
}

export function PreprocessingInfo({ preprocessing }: PreprocessingInfoProps) {
  const hasWarnings =
    preprocessing.warnings && preprocessing.warnings.length > 0;
  const columnsAdded =
    preprocessing.columns_after_preprocessing - preprocessing.columns_original;

  return (
    <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
          <Database className="h-5 w-5" />
          Preprocesamiento de Datos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status do Pré-processamento */}
        <Alert
          className={
            hasWarnings
              ? "border-yellow-300 bg-yellow-50 dark:bg-yellow-950/20"
              : "border-green-300 bg-green-50 dark:bg-green-950/20"
          }
        >
          <div className="flex items-start gap-2">
            {hasWarnings ? (
              <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
            )}
            <div className="flex-1">
              <AlertTitle className="mb-1">
                {hasWarnings
                  ? "Datos procesados con ajustes automáticos"
                  : "Datos procesados con éxito"}
              </AlertTitle>
              <AlertDescription className="text-sm">
                {hasWarnings
                  ? "Algunas columnas fueron ajustadas automáticamente para garantizar la compatibilidad."
                  : "Todos los datos fueron procesados correctamente sin necesidad de ajustes."}
              </AlertDescription>
            </div>
          </div>
        </Alert>

        {/* Estatísticas de Processamento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <FileSpreadsheet className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Filas Procesadas
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {preprocessing.rows_processed}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <Database className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Columnas Originales
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {preprocessing.columns_original}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <Database className="h-4 w-4 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Después del Procesamiento
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {preprocessing.columns_after_preprocessing}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <Info className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Features Creados
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              +{columnsAdded}
            </p>
          </div>
        </div>

        {/* Warnings */}
        {hasWarnings && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Ajustes Aplicados
              </h4>
            </div>
            <div className="space-y-1.5">
              {(preprocessing.warnings || []).map((warning, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-sm bg-white dark:bg-gray-800 p-2 rounded border border-yellow-200 dark:border-yellow-800"
                >
                  <Badge variant="outline" className="mt-0.5 text-xs">
                    {index + 1}
                  </Badge>
                  <span className="text-gray-700 dark:text-gray-300 flex-1">
                    {warning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Etapas de Pré-processamento */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
            Etapas de Preprocesamiento Aplicadas
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                1. Validación de estructura
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                2. Tratamiento de valores ausentes
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                3. Tratamiento de outliers
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                4. Codificación categórica
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                5. Normalización (Z-score)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                6. Feature engineering
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
