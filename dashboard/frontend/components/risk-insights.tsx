"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertTriangle,
  AlertCircle,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  Lightbulb,
  BookOpen,
  MessageSquare,
} from "lucide-react";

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
  students: Array<{
    student_id: number;
    prediction: "Aprovado" | "Reprovado";
    probability: number;
    risk_level: "baixo" | "médio" | "alto";
  }>;
}

interface RiskInsightsProps {
  data: AnalysisData;
}

export function RiskInsights({ data }: RiskInsightsProps) {
  const highRiskStudents = data.students.filter((s) => s.risk_level === "alto");
  const mediumRiskStudents = data.students.filter(
    (s) => s.risk_level === "médio"
  );
  const lowRiskStudents = data.students.filter((s) => s.risk_level === "baixo");

  const getRiskLevel = () => {
    const highRiskPercentage = data.summary.high_risk_percentage;
    if (highRiskPercentage > 30) return "crítico";
    if (highRiskPercentage > 15) return "elevado";
    if (highRiskPercentage > 5) return "moderado";
    return "baixo";
  };

  const getInsights = () => {
    const insights = [];
    const riskLevel = getRiskLevel();

    // Insight basado en el nivel de riesgo general
    if (riskLevel === "crítico") {
      insights.push({
        type: "critical",
        icon: AlertCircle,
        title: "Situación Crítica",
        description:
          "Más del 30% de los estudiantes están en alto riesgo. Intervención inmediata necesaria.",
        action: "Implementar plan de emergencia académica",
      });
    } else if (riskLevel === "elevado") {
      insights.push({
        type: "warning",
        icon: AlertTriangle,
        title: "Riesgo Elevado",
        description:
          "Entre 15-30% de los estudiantes en alto riesgo. Monitoreo intensivo recomendado.",
        action: "Aumentar frecuencia de seguimiento",
      });
    }

    // Insights basados en la distribución
    if (data.summary.low_risk > data.summary.total_students * 0.6) {
      insights.push({
        type: "success",
        icon: CheckCircle,
        title: "Rendimiento Positivo",
        description:
          "Más del 60% de los estudiantes están con riesgo bajo. Mantener estrategias actuales.",
        action: "Mantener prácticas pedagógicas actuales",
      });
    }

    if (data.summary.medium_risk > data.summary.total_students * 0.4) {
      insights.push({
        type: "info",
        icon: Lightbulb,
        title: "Oportunidad de Mejora",
        description:
          "Gran número de estudiantes en riesgo medio. Enfoque en estrategias preventivas.",
        action: "Implementar programa de refuerzo preventivo",
      });
    }

    return insights;
  };

  const getRecommendations = () => {
    const recommendations = [];

    // Recomendaciones basadas en el número de estudiantes de alto riesgo
    if (highRiskStudents.length > 0) {
      recommendations.push({
        category: "Intervención Inmediata",
        items: [
          "Programar reuniones individuales con estudiantes de alto riesgo",
          "Implementar tutorías específicas",
          "Crear grupos de estudio dirigidos",
          "Seguimiento semanal personalizado",
        ],
      });
    }

    if (mediumRiskStudents.length > 0) {
      recommendations.push({
        category: "Prevención",
        items: [
          "Revisión de contenido en clase",
          "Ejercicios prácticos adicionales",
          "Evaluaciones formativas más frecuentes",
          "Retroalimentación individualizada",
        ],
      });
    }

    recommendations.push({
      category: "Estrategias Generales",
      items: [
        "Monitoreo continuo de rendimiento",
        "Comunicación regular con estudiantes",
        "Ajuste de metodologías según sea necesario",
        "Apoyo psicopedagógico cuando sea necesario",
      ],
    });

    return recommendations;
  };

  const getWeekInsights = () => {
    const week = data.week;
    const insights = [];

    if (week <= 4) {
      insights.push({
        icon: Clock,
        title: "Inicio del Semestre",
        description:
          "Período crucial para identificar estudiantes que necesitan apoyo desde el inicio.",
        color: "text-blue-600",
      });
    } else if (week <= 8) {
      insights.push({
        icon: Target,
        title: "Primer Hito",
        description:
          "Momento ideal para intervenciones preventivas basadas en las primeras evaluaciones.",
        color: "text-yellow-600",
      });
    } else if (week <= 12) {
      insights.push({
        icon: TrendingUp,
        title: "Mitad del Semestre",
        description:
          "Período crítico donde las intervenciones pueden tener mayor impacto en la recuperación.",
        color: "text-orange-600",
      });
    } else {
      insights.push({
        icon: AlertCircle,
        title: "Final del Semestre",
        description:
          "Últimas oportunidades para intervenciones antes de las evaluaciones finales.",
        color: "text-red-600",
      });
    }

    return insights;
  };

  const insights = getInsights();
  const recommendations = getRecommendations();
  const weekInsights = getWeekInsights();

  return (
    <div className="space-y-6">
      {/* Alertas Principais */}
      {insights.length > 0 && (
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <Alert
              key={index}
              className={`border-l-4 ${
                insight.type === "critical"
                  ? "border-l-red-500 bg-red-50"
                  : insight.type === "warning"
                  ? "border-l-yellow-500 bg-yellow-50"
                  : insight.type === "success"
                  ? "border-l-green-500 bg-green-50"
                  : "border-l-blue-500 bg-blue-50"
              }`}
            >
              <insight.icon className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <div className="font-semibold">{insight.title}</div>
                  <div>{insight.description}</div>
                  <div className="text-sm font-medium italic">
                    💡 {insight.action}
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* Insights de la Semana */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Contexto de la Semana {data.week}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weekInsights.map((insight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 border rounded-lg"
              >
                <insight.icon className={`h-5 w-5 ${insight.color} mt-0.5`} />
                <div>
                  <h4 className="font-semibold">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {insight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recomendaciones Estratégicas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Recomendaciones Estratégicas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-medium">
                    {rec.category}
                  </Badge>
                  {rec.category === "Intervención Inmediata" && (
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  )}
                  {rec.category === "Prevención" && (
                    <Target className="h-4 w-4 text-yellow-500" />
                  )}
                  {rec.category === "Estrategias Generales" && (
                    <BookOpen className="h-4 w-4 text-blue-500" />
                  )}
                </div>
                <ul className="space-y-2 ml-4">
                  {rec.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-2 text-sm"
                    >
                      <span className="text-muted-foreground">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Acción */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-800">
                  Acción Inmediata
                </p>
                <p className="text-2xl font-bold text-red-600">
                  {highRiskStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  estudiantes necesitan intervención urgente
                </p>
              </div>
              <MessageSquare className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-800">Monitoreo</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {mediumRiskStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  estudiantes en seguimiento preventivo
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-800">
                  Rendimiento
                </p>
                <p className="text-2xl font-bold text-green-600">
                  {lowRiskStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  estudiantes con buen rendimiento
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
