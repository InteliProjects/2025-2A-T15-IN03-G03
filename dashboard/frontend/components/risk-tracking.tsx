"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertTriangle,
  Plus,
  Edit,
  User,
  MessageSquare,
  Target,
  CheckCircle,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

interface TrackedStudent {
  id: string;
  student_id: number;
  name?: string;
  risk_level: "alto" | "médio" | "baixo";
  added_date: string;
  added_by: string;
  status: "active" | "resolved" | "monitoring";
  notes: string;
  interventions: Intervention[];
}

interface Intervention {
  id: string;
  date: string;
  type: "meeting" | "tutoring" | "email" | "phone" | "other";
  description: string;
  outcome?: string;
  created_by: string;
}

export function RiskTracking() {
  const [trackedStudents, setTrackedStudents] = useState<TrackedStudent[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "active" | "resolved" | "monitoring"
  >("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isInterventionDialogOpen, setIsInterventionDialogOpen] =
    useState(false);
  const [selectedStudent, setSelectedStudent] = useState<TrackedStudent | null>(
    null
  );
  const [newStudent, setNewStudent] = useState({
    student_id: "",
    name: "",
    risk_level: "alto" as "alto" | "médio" | "baixo",
    notes: "",
  });

  // Carregar dados salvos do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tracked-students");
    if (saved) {
      setTrackedStudents(JSON.parse(saved));
    }
  }, []);

  // Salvar dados no localStorage
  const saveTrackedStudents = (students: TrackedStudent[]) => {
    setTrackedStudents(students);
    localStorage.setItem("tracked-students", JSON.stringify(students));
  };

  const addStudentToTracking = () => {
    if (!newStudent.student_id) {
      toast.error("ID do estudante é obrigatório");
      return;
    }

    const studentExists = trackedStudents.find(
      (s) => s.student_id === parseInt(newStudent.student_id)
    );

    if (studentExists) {
      toast.error("Estudante já está sendo rastreado");
      return;
    }

    const student: TrackedStudent = {
      id: Date.now().toString(),
      student_id: parseInt(newStudent.student_id),
      name: newStudent.name || `Estudante ${newStudent.student_id}`,
      risk_level: newStudent.risk_level,
      added_date: new Date().toISOString(),
      added_by: "Professor Atual", // Em uma implementação real, viria do contexto de auth
      status: "active",
      notes: newStudent.notes,
      interventions: [],
    };

    const updated = [...trackedStudents, student];
    saveTrackedStudents(updated);
    setNewStudent({ student_id: "", name: "", risk_level: "alto", notes: "" });
    setIsAddDialogOpen(false);
    toast.success("Estudante adicionado ao rastreamento");
  };

  const addIntervention = (
    studentId: string,
    intervention: Omit<Intervention, "id" | "created_by">
  ) => {
    const updated = trackedStudents.map((student) => {
      if (student.id === studentId) {
        const newIntervention: Intervention = {
          ...intervention,
          id: Date.now().toString(),
          created_by: "Professor Atual",
        };
        return {
          ...student,
          interventions: [...student.interventions, newIntervention],
        };
      }
      return student;
    });

    saveTrackedStudents(updated);
    toast.success("Intervenção registrada");
  };

  const updateStudentStatus = (
    studentId: string,
    status: TrackedStudent["status"]
  ) => {
    const updated = trackedStudents.map((student) =>
      student.id === studentId ? { ...student, status } : student
    );
    saveTrackedStudents(updated);
    toast.success("Status atualizado");
  };

  const filteredStudents = trackedStudents.filter((student) => {
    const matchesSearch =
      student.student_id.toString().includes(searchTerm) ||
      student.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800";
      case "monitoring":
        return "bg-yellow-100 text-yellow-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInterventionIcon = (type: string) => {
    switch (type) {
      case "meeting":
        return <User className="h-4 w-4" />;
      case "tutoring":
        return <Target className="h-4 w-4" />;
      case "email":
        return <MessageSquare className="h-4 w-4" />;
      case "phone":
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <Edit className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header com controles */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Rastreamento de Estudantes em Risco
            </CardTitle>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Adicionar Estudante
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adicionar Estudante ao Rastreamento</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">
                      ID do Estudante *
                    </label>
                    <Input
                      value={newStudent.student_id}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          student_id: e.target.value,
                        })
                      }
                      placeholder="Digite o ID do estudante"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Nome (opcional)
                    </label>
                    <Input
                      value={newStudent.name}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, name: e.target.value })
                      }
                      placeholder="Nome do estudante"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Nível de Risco
                    </label>
                    <Select
                      value={newStudent.risk_level}
                      onValueChange={(value: "alto" | "médio" | "baixo") =>
                        setNewStudent({ ...newStudent, risk_level: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="alto">Alto Risco</SelectItem>
                        <SelectItem value="médio">Médio Risco</SelectItem>
                        <SelectItem value="baixo">Baixo Risco</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Observações</label>
                    <Textarea
                      value={newStudent.notes}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, notes: e.target.value })
                      }
                      placeholder="Observações sobre o estudante..."
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                    >
                      Cancelar
                    </Button>
                    <Button onClick={addStudentToTracking}>Adicionar</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Input
                placeholder="Buscar por ID ou nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(
                value: "all" | "active" | "resolved" | "monitoring"
              ) => setFilterStatus(value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os status</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="monitoring">Monitorando</SelectItem>
                <SelectItem value="resolved">Resolvido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista de estudantes rastreados */}
      <Card>
        <CardHeader>
          <CardTitle>
            Estudantes Rastreados ({filteredStudents.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredStudents.length === 0 ? (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Nenhum estudante sendo rastreado no momento.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredStudents.map((student) => (
                <Card key={student.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div>
                          <h3 className="font-semibold">
                            {student.name} (ID: {student.student_id})
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Adicionado em{" "}
                            {new Date(student.added_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getRiskColor(student.risk_level)}>
                          {student.risk_level}
                        </Badge>
                        <Badge className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                      </div>
                    </div>

                    {student.notes && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {student.notes}
                      </p>
                    )}

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-medium">
                        Intervenções: {student.interventions.length}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedStudent(student);
                          setIsInterventionDialogOpen(true);
                        }}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Nova Intervenção
                      </Button>
                    </div>

                    {student.interventions.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">
                          Últimas Intervenções:
                        </h4>
                        {student.interventions.slice(-2).map((intervention) => (
                          <div
                            key={intervention.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            {getInterventionIcon(intervention.type)}
                            <span>
                              {new Date(intervention.date).toLocaleDateString()}
                            </span>
                            <span>-</span>
                            <span>{intervention.description}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          updateStudentStatus(student.id, "monitoring")
                        }
                        disabled={student.status === "monitoring"}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        Monitorar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          updateStudentStatus(student.id, "resolved")
                        }
                        disabled={student.status === "resolved"}
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Resolver
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog para adicionar intervenção */}
      <Dialog
        open={isInterventionDialogOpen}
        onOpenChange={setIsInterventionDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Nova Intervenção - {selectedStudent?.name} (ID:{" "}
              {selectedStudent?.student_id})
            </DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <InterventionForm
              studentId={selectedStudent.id}
              onAddIntervention={addIntervention}
              onClose={() => setIsInterventionDialogOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Componente para formulário de intervenção
function InterventionForm({
  studentId,
  onAddIntervention,
  onClose,
}: {
  studentId: string;
  onAddIntervention: (
    studentId: string,
    intervention: Omit<Intervention, "id" | "created_by">
  ) => void;
  onClose: () => void;
}) {
  const [intervention, setIntervention] = useState({
    date: new Date().toISOString().split("T")[0],
    type: "meeting" as "meeting" | "tutoring" | "email" | "phone" | "other",
    description: "",
    outcome: "",
  });

  const handleSubmit = () => {
    if (!intervention.description) {
      toast.error("Descrição é obrigatória");
      return;
    }

    onAddIntervention(studentId, intervention);
    setIntervention({
      date: new Date().toISOString().split("T")[0],
      type: "meeting",
      description: "",
      outcome: "",
    });
    onClose();
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Data *</label>
        <Input
          type="date"
          value={intervention.date}
          onChange={(e) =>
            setIntervention({ ...intervention, date: e.target.value })
          }
        />
      </div>
      <div>
        <label className="text-sm font-medium">Tipo de Intervenção *</label>
        <Select
          value={intervention.type}
          onValueChange={(
            value: "meeting" | "tutoring" | "email" | "phone" | "other"
          ) => setIntervention({ ...intervention, type: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="meeting">Reunião</SelectItem>
            <SelectItem value="tutoring">Tutoria</SelectItem>
            <SelectItem value="email">Email</SelectItem>
            <SelectItem value="phone">Telefone</SelectItem>
            <SelectItem value="other">Outro</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="text-sm font-medium">Descrição *</label>
        <Textarea
          value={intervention.description}
          onChange={(e) =>
            setIntervention({ ...intervention, description: e.target.value })
          }
          placeholder="Descreva a intervenção realizada..."
          rows={3}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Resultado (opcional)</label>
        <Textarea
          value={intervention.outcome}
          onChange={(e) =>
            setIntervention({ ...intervention, outcome: e.target.value })
          }
          placeholder="Resultado da intervenção..."
          rows={2}
        />
      </div>
      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit}>Registrar Intervenção</Button>
      </div>
    </div>
  );
}
