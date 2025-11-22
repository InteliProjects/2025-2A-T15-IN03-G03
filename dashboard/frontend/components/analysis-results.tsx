"use client";

import { TrendingUp, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RiskCharts } from "@/components/risk-charts";
import { HighRiskStudents } from "@/components/high-risk-students";
import { RiskInsights } from "@/components/risk-insights";

interface StudentAnalysis {
  student_id: number;
  prediction: "Aprovado" | "Reprovado";
  probability: number;
  risk_level: "baixo" | "médio" | "alto";
}

interface AnalysisData {
  success: boolean;
  week: number;
  summary: {
    total_students: number;
    high_risk: number;
    medium_risk: number;
    low_risk: number;
    high_risk_percentage: number;
  };
  students: StudentAnalysis[];
}

interface AnalysisResultsProps {
  data: AnalysisData;
  fileName: string;
}

export function AnalysisResults({ data, fileName }: AnalysisResultsProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Análisis de Riesgo de Reprobación - Semana {data.week}
          </CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="h-4 w-4" />
            Archivo: {fileName}
          </div>
        </CardHeader>
      </Card>

      {/* Tabs con diferentes visualizaciones */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visión General</TabsTrigger>
          <TabsTrigger value="insights">Insights y Alertas</TabsTrigger>
          <TabsTrigger value="charts">Gráficos y Analytics</TabsTrigger>
          <TabsTrigger value="students">Análisis de Estudiantes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <RiskCharts data={data} />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <RiskInsights data={data} />
        </TabsContent>

        <TabsContent value="charts" className="space-y-6">
          <RiskCharts data={data} />
        </TabsContent>

        <TabsContent value="students" className="space-y-6">
          <HighRiskStudents
            students={data.students}
            totalStudents={data.summary.total_students}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
