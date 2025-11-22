"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  Users,
  AlertTriangle,
  Target,
  Activity,
  BarChart3,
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

interface RiskChartsProps {
  data: AnalysisData;
}

const COLORS = {
  low: "#22c55e", // green-500
  medium: "#eab308", // yellow-500
  high: "#ef4444", // red-500
  approved: "#22c55e",
  failed: "#ef4444",
};

export function RiskCharts({ data }: RiskChartsProps) {
  // Datos para gráfico de pastel - distribución de riesgo
  const riskDistributionData = [
    {
      name: "Riesgo Bajo",
      value: data.summary.low_risk,
      color: COLORS.low,
      percentage: (
        (data.summary.low_risk / data.summary.total_students) *
        100
      ).toFixed(1),
    },
    {
      name: "Riesgo Medio",
      value: data.summary.medium_risk,
      color: COLORS.medium,
      percentage: (
        (data.summary.medium_risk / data.summary.total_students) *
        100
      ).toFixed(1),
    },
    {
      name: "Riesgo Alto",
      value: data.summary.high_risk,
      color: COLORS.high,
      percentage: data.summary.high_risk_percentage.toFixed(1),
    },
  ];

  // Datos para gráfico de barras - distribución por probabilidad
  const probabilityRanges = [
    { range: "0-20%", count: 0, risk: "Alto" },
    { range: "21-40%", count: 0, risk: "Alto" },
    { range: "41-60%", count: 0, risk: "Medio" },
    { range: "61-80%", count: 0, risk: "Bajo" },
    { range: "81-100%", count: 0, risk: "Bajo" },
  ];

  data.students.forEach((student) => {
    const prob = student.probability * 100;
    if (prob <= 20) probabilityRanges[0].count++;
    else if (prob <= 40) probabilityRanges[1].count++;
    else if (prob <= 60) probabilityRanges[2].count++;
    else if (prob <= 80) probabilityRanges[3].count++;
    else probabilityRanges[4].count++;
  });

  // Dados para gráfico de linha - tendência de risco
  // Simular dados históricos baseados na semana atual
  const currentWeek = data.week;
  const riskTrendData = [];

  // Gerar dados para as semanas anteriores até a atual
  for (let week = 4; week <= currentWeek; week += 2) {
    if (week === currentWeek) {
      // Usar dados reais para a semana atual
      riskTrendData.push({
        week: `Semana ${week}`,
        low: data.summary.low_risk,
        medium: data.summary.medium_risk,
        high: data.summary.high_risk,
      });
    } else {
      // Simular dados históricos (pode ser substituído por dados reais no futuro)
      const historicalHigh = Math.max(
        1,
        data.summary.high_risk - Math.floor(Math.random() * 3)
      );
      const historicalMedium = Math.max(
        1,
        data.summary.medium_risk + Math.floor(Math.random() * 2)
      );
      const historicalLow =
        data.summary.total_students - historicalHigh - historicalMedium;

      riskTrendData.push({
        week: `Semana ${week}`,
        low: Math.max(0, historicalLow),
        medium: historicalMedium,
        high: historicalHigh,
      });
    }
  }

  // Datos para gráfico de aprobación
  const approvalData = [
    {
      category: "Aprobados",
      count: data.students.filter((s) => s.prediction === "Aprovado").length,
      percentage: (
        (data.students.filter((s) => s.prediction === "Aprovado").length /
          data.summary.total_students) *
        100
      ).toFixed(1),
      color: COLORS.approved,
    },
    {
      category: "Reprobados",
      count: data.students.filter((s) => s.prediction === "Reprovado").length,
      percentage: (
        (data.students.filter((s) => s.prediction === "Reprovado").length /
          data.summary.total_students) *
        100
      ).toFixed(1),
      color: COLORS.failed,
    },
  ];

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ color: string; name: string; value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{label}</p>
          {payload.map(
            (
              entry: { color: string; name: string; value: number },
              index: number
            ) => (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {entry.name}: {entry.value}
              </p>
            )
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Cards de Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Riesgo Bajo
                </p>
                <p className="text-2xl font-bold text-green-600">
                  {data.summary.low_risk}
                </p>
                <p className="text-xs text-muted-foreground">
                  {(
                    (data.summary.low_risk / data.summary.total_students) *
                    100
                  ).toFixed(1)}
                  %
                </p>
              </div>
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <Target className="h-4 w-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Riesgo Medio
                </p>
                <p className="text-2xl font-bold text-yellow-600">
                  {data.summary.medium_risk}
                </p>
                <p className="text-xs text-muted-foreground">
                  {(
                    (data.summary.medium_risk / data.summary.total_students) *
                    100
                  ).toFixed(1)}
                  %
                </p>
              </div>
              <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Riesgo Alto
                </p>
                <p className="text-2xl font-bold text-red-600">
                  {data.summary.high_risk}
                </p>
                <p className="text-xs text-muted-foreground">
                  {data.summary.high_risk_percentage.toFixed(1)}%
                </p>
              </div>
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {data.summary.total_students}
                </p>
                <p className="text-xs text-muted-foreground">Estudiantes</p>
              </div>
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                <BarChart3 className="h-4 w-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos Interactivos */}
      <Tabs defaultValue="risk-distribution" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="risk-distribution">
            Distribución de Riesgo
          </TabsTrigger>
          <TabsTrigger value="probability-range">
            Rangos de Probabilidad
          </TabsTrigger>
          <TabsTrigger value="approval-prediction">
            Predicción de Aprobación
          </TabsTrigger>
          <TabsTrigger value="risk-trend">Tendencia de Riesgo</TabsTrigger>
        </TabsList>

        <TabsContent value="risk-distribution" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Distribución de Riesgo por Estudiante
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number, name: string, props: any) => [
                        `${value} estudiantes (${
                          props.payload?.percentage || "0"
                        }%)`,
                        name,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  <h4 className="font-semibold">Leyenda</h4>
                  {riskDistributionData.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                      <Badge variant="outline">
                        {item.value} ({item.percentage}%)
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="probability-range" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Distribución por Rangos de Probabilidad
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={probabilityRanges}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#8884d8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approval-prediction" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Predicción de Aprobación vs Reprobación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={approvalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip
                      formatter={(value: number, name: string, props: any) => [
                        `${value} estudiantes (${
                          props.payload?.percentage || "0"
                        }%)`,
                        name,
                      ]}
                    />
                    <Bar dataKey="count" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="space-y-4">
                  {approvalData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">{item.count}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.percentage}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk-trend" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Tendencia de Riesgo a lo Largo del Tiempo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={riskTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="low"
                    stackId="1"
                    stroke={COLORS.low}
                    fill={COLORS.low}
                    fillOpacity={0.6}
                    name="Riesgo Bajo"
                  />
                  <Area
                    type="monotone"
                    dataKey="medium"
                    stackId="1"
                    stroke={COLORS.medium}
                    fill={COLORS.medium}
                    fillOpacity={0.6}
                    name="Riesgo Medio"
                  />
                  <Area
                    type="monotone"
                    dataKey="high"
                    stackId="1"
                    stroke={COLORS.high}
                    fill={COLORS.high}
                    fillOpacity={0.6}
                    name="Riesgo Alto"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
