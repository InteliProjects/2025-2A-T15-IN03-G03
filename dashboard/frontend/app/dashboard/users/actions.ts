"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/app/data/admin/require-admin";

const editUserSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Email inválido"),
  role: z.enum(["admin", "user"]),
});

const banUserSchema = z.object({
  reason: z.string().min(1, "El motivo del bloqueo es obligatorio"),
  expires: z.date().nullable().optional(),
});

export async function editUserAction(
  userId: string,
  data: {
    name: string;
    email: string;
    role: "admin" | "user";
  }
) {
  try {
    await requireAdmin();

    // Validar dados
    const validatedData = editUserSchema.parse(data);

    // Verificar se o email já existe em outro usuário
    const existingUser = await prisma.user.findFirst({
      where: {
        email: validatedData.email,
        id: { not: userId },
      },
    });

    if (existingUser) {
      return {
        success: false,
        error: "Este email ya está siendo usado por otro usuario",
      };
    }

    // Actualizar usuario
    await prisma.user.update({
      where: { id: userId },
      data: {
        name: validatedData.name,
        email: validatedData.email,
        role: validatedData.role,
      },
    });

    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("Error al editar usuario:", error);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues[0]?.message || "Datos inválidos",
      };
    }

    return {
      success: false,
      error: "Error interno del servidor",
    };
  }
}

export async function banUserAction(
  userId: string,
  reason: string,
  expires?: Date | null
) {
  try {
    await requireAdmin();

    // Validar dados
    const validatedData = banUserSchema.parse({
      reason,
      expires,
    });

    // Verificar si el usuario existe
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    // No permitir bloquear otros administradores
    if (user.role === "admin") {
      return {
        success: false,
        error: "No es posible bloquear otros administradores",
      };
    }

    // Bloquear usuario
    await prisma.user.update({
      where: { id: userId },
      data: {
        banned: true,
        banReason: validatedData.reason,
        banExpires: validatedData.expires,
      },
    });

    // Invalidar todas las sesiones del usuario
    await prisma.session.deleteMany({
      where: { userId },
    });

    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("Error al bloquear usuario:", error);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues[0]?.message || "Datos inválidos",
      };
    }

    return {
      success: false,
      error: "Error interno del servidor",
    };
  }
}

export async function unbanUserAction(userId: string) {
  try {
    await requireAdmin();

    // Verificar si el usuario existe
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    // Desbloquear usuario
    await prisma.user.update({
      where: { id: userId },
      data: {
        banned: false,
        banReason: null,
        banExpires: null,
      },
    });

    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("Error al desbloquear usuario:", error);
    return {
      success: false,
      error: "Error interno del servidor",
    };
  }
}

export async function deleteUserAction(userId: string) {
  try {
    await requireAdmin();

    // Verificar si el usuario existe
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    // No permitir eliminar otros administradores
    if (user.role === "admin") {
      return {
        success: false,
        error: "No es posible eliminar otros administradores",
      };
    }

    // Eliminar todas las sesiones del usuario primero
    await prisma.session.deleteMany({
      where: { userId },
    });

    // Eliminar el usuario
    await prisma.user.delete({
      where: { id: userId },
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    return {
      success: false,
      error: "Error interno del servidor",
    };
  }
}
