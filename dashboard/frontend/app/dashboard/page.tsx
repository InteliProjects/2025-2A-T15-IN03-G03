import { RiskAnalysisUploader } from "@/components/risk-analysis-uploader";

export default async function DashboardPage() {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">
        Análisis de Riesgo de Reprobación
      </h1>
      <p className="text-muted-foreground">
        Cargue un archivo CSV con datos de los estudiantes para analizar el
        riesgo de reprobación.
      </p>
      <div className="pt-4">
        <RiskAnalysisUploader />
      </div>
    </div>
  );
}
