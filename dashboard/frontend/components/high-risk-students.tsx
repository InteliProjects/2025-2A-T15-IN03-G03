"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle,
  AlertCircle,
  Search,
  Filter,
  TrendingDown,
  User,
  Target,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface StudentAnalysis {
  student_id: number;
  prediction: "Aprovado" | "Reprovado";
  probability: number;
  risk_level: "baixo" | "médio" | "alto";
}

interface HighRiskStudentsProps {
  students: StudentAnalysis[];
  totalStudents: number;
}

export function HighRiskStudents({
  students,
  totalStudents,
}: HighRiskStudentsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRisk, setFilterRisk] = useState<
    "all" | "alto" | "médio" | "baixo"
  >("all");
  const [sortBy, setSortBy] = useState<"risk" | "probability" | "id">("risk");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [expandedStudents, setExpandedStudents] = useState<Set<number>>(
    new Set()
  );

  // Filtrar e ordenar estudantes
  const filteredStudents = students
    .filter((student) => {
      const matchesSearch = student.student_id.toString().includes(searchTerm);
      const matchesRisk =
        filterRisk === "all" || student.risk_level === filterRisk;
      return matchesSearch && matchesRisk;
    })
    .sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "risk":
          const riskOrder = { alto: 3, médio: 2, baixo: 1 };
          comparison = riskOrder[a.risk_level] - riskOrder[b.risk_level];
          break;
        case "probability":
          comparison = a.probability - b.probability;
          break;
        case "id":
          comparison = a.student_id - b.student_id;
          break;
      }

      return sortOrder === "desc" ? -comparison : comparison;
    });

  const highRiskStudents = filteredStudents.filter(
    (s) => s.risk_level === "alto"
  );
  const mediumRiskStudents = filteredStudents.filter(
    (s) => s.risk_level === "médio"
  );

  const toggleStudentExpansion = (studentId: number) => {
    const newExpanded = new Set(expandedStudents);
    if (newExpanded.has(studentId)) {
      newExpanded.delete(studentId);
    } else {
      newExpanded.add(studentId);
    }
    setExpandedStudents(newExpanded);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "alto":
        return "bg-red-100 text-red-800 border-red-200";
      case "médio":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "baixo":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "alto":
        return <AlertCircle className="h-4 w-4" />;
      case "médio":
        return <AlertTriangle className="h-4 w-4" />;
      case "baixo":
        return <Target className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getRecommendation = (student: StudentAnalysis) => {
    if (student.risk_level === "alto") {
      return "Acción inmediata necesaria: programación de tutorías, refuerzo académico y seguimiento individual.";
    } else if (student.risk_level === "médio") {
      return "Monitoreo activo: revisión de contenido y seguimiento regular.";
    } else {
      return "Mantener rendimiento actual: incentivar continuidad y apoyo a compañeros.";
    }
  };

  return (
    <div className="space-y-6">
      {/* Alertas de Alto Risco */}
      {highRiskStudents.length > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>⚠️ ¡Atención!</strong> {highRiskStudents.length}{" "}
            estudiante(s) en alto riesgo de reprobación necesitan intervención
            inmediata.
          </AlertDescription>
        </Alert>
      )}

      {/* Controles de Filtro */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros y Controles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              value={filterRisk}
              onValueChange={(value: "all" | "alto" | "médio" | "baixo") =>
                setFilterRisk(value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por riesgo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los niveles</SelectItem>
                <SelectItem value="alto">Alto riesgo</SelectItem>
                <SelectItem value="médio">Riesgo medio</SelectItem>
                <SelectItem value="baixo">Riesgo bajo</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={sortBy}
              onValueChange={(value: "risk" | "probability" | "id") =>
                setSortBy(value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risk">Nivel de riesgo</SelectItem>
                <SelectItem value="probability">
                  Probabilidad de Aprobar
                </SelectItem>
                <SelectItem value="id">ID del estudiante</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="flex items-center gap-2"
            >
              {sortOrder === "asc" ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              {sortOrder === "asc" ? "Ascendente" : "Descendente"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resumen de Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm font-medium text-red-800">Riesgo Alto</p>
                <p className="text-2xl font-bold text-red-600">
                  {highRiskStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {((highRiskStudents.length / totalStudents) * 100).toFixed(1)}
                  % del total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-yellow-800">
                  Riesgo Medio
                </p>
                <p className="text-2xl font-bold text-yellow-600">
                  {mediumRiskStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {((mediumRiskStudents.length / totalStudents) * 100).toFixed(
                    1
                  )}
                  % del total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-blue-800">Filtrados</p>
                <p className="text-2xl font-bold text-blue-600">
                  {filteredStudents.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  de {students.length} estudiantes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de Estudiantes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Análisis Detallado de Estudiantes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Predicción</TableHead>
                  <TableHead>Probabilidad de Aprobar</TableHead>
                  <TableHead>Nivel de Riesgo</TableHead>
                  <TableHead>Recomendación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => {
                  const isExpanded = expandedStudents.has(student.student_id);

                  return (
                    <TableRow key={student.student_id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {student.risk_level === "alto" && (
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                          )}
                          {student.student_id}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            student.prediction === "Aprovado"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {student.prediction}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Progress
                              value={student.probability * 100}
                              className="w-20 h-2"
                            />
                            <span className="text-sm font-medium min-w-[3rem]">
                              {(student.probability * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {student.probability >= 0.8
                              ? "Muy alta"
                              : student.probability >= 0.6
                              ? "Alta"
                              : student.probability >= 0.4
                              ? "Media"
                              : student.probability >= 0.2
                              ? "Baja"
                              : "Muy baja"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`flex items-center gap-1 w-fit ${getRiskColor(
                            student.risk_level
                          )}`}
                        >
                          {getRiskIcon(student.risk_level)}
                          {student.risk_level}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <p className="text-sm line-clamp-2">
                            {getRecommendation(student)}
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
