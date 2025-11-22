import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";

// Tipos para a resposta da API do backend
interface StudentAnalysis {
  student_id: number;
  prediction: "Aprovado" | "Reprovado";
  probability: number;
  risk_level: "baixo" | "médio" | "alto";
}

interface PreprocessingInfo {
  warnings: string[] | null;
  rows_processed: number;
  columns_original: number;
  columns_after_preprocessing: number;
}

interface AnalysisResponse {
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
  students: StudentAnalysis[];
}

export async function POST(request: NextRequest) {
  try {
    // Extrair arquivo e semana da requisição
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const week = formData.get("week") as string;

    // Validações de segurança
    if (!file) {
      return NextResponse.json(
        { error: "Arquivo não fornecido" },
        { status: 400 }
      );
    }

    if (!week || !["4", "8", "12", "15"].includes(week)) {
      return NextResponse.json(
        { error: "Semana inválida. Deve ser 4, 8, 12 ou 15" },
        { status: 400 }
      );
    }

    // Validar tipo de arquivo (CSV ou Excel)
    const allowedTypes = [
      "text/csv",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    // Também aceitar pela extensão do arquivo
    const fileName = file.name.toLowerCase();
    const isValidExtension =
      fileName.endsWith(".csv") ||
      fileName.endsWith(".xlsx") ||
      fileName.endsWith(".xls");

    if (!allowedTypes.includes(file.type) && !isValidExtension) {
      return NextResponse.json(
        { error: "Tipo de arquivo não suportado. Use CSV ou Excel (.xlsx)." },
        { status: 400 }
      );
    }

    // Validar tamanho do arquivo (10MB máximo)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "Arquivo muito grande. Máximo 10MB." },
        { status: 400 }
      );
    }

    // Preparar dados para enviar ao backend
    const backendFormData = new FormData();
    backendFormData.append("file", file);

    // Fazer requisição para o backend
    const backendResponse = await fetch(
      `${env.BACKEND_URL}/upload?week=${week}`,
      {
        method: "POST",
        body: backendFormData,
        headers: {
          // Não definir Content-Type, deixar o browser definir automaticamente
          // para FormData
        },
      }
    );

    // Verificar se a resposta do backend foi bem-sucedida
    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error("Erro do backend:", errorText);

      return NextResponse.json(
        {
          error: "Erro na análise do backend",
          details: errorText,
        },
        { status: backendResponse.status }
      );
    }

    // Parse da resposta do backend
    const analysisData: AnalysisResponse = await backendResponse.json();

    // Validar estrutura da resposta
    if (!analysisData.success || !analysisData.students) {
      return NextResponse.json(
        { error: "Resposta inválida do backend" },
        { status: 500 }
      );
    }

    // Retornar dados analisados com informações de pré-processamento
    return NextResponse.json({
      success: true,
      data: analysisData,
      metadata: {
        fileName: file.name,
        fileSize: file.size,
        analyzedAt: new Date().toISOString(),
      },
      preprocessing: analysisData.preprocessing || null,
    });
  } catch (error) {
    console.error("Erro no processamento:", error);

    return NextResponse.json(
      {
        error: "Erro interno do servidor",
        details: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    );
  }
}

// Endpoint para verificar status do backend
export async function GET() {
  try {
    const response = await fetch(`${env.BACKEND_URL}/health`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          status: "error",
          message: "Backend não disponível",
        },
        { status: 503 }
      );
    }

    const healthData = await response.json();

    return NextResponse.json({
      status: "ok",
      backend: healthData,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        status: "error",
        message: "Erro ao conectar com o backend",
      },
      { status: 503 }
    );
  }
}
