"use server";

import { auth } from "@/lib/auth";
import { getTranslatedAuthError } from "@/lib/auth-translations";

export const signIn = async (email: string, password: string) => {
  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    });
    return {
      success: true,
      message: "Inicio de sesión exitoso",
    };
  } catch (error) {
    return {
      success: false,
      message: getTranslatedAuthError(
        error as Error,
        "Error al iniciar sesión"
      ),
    };
  }
};

export const signUp = async (name: string, email: string, password: string) => {
  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });

    return {
      success: true,
      message: "Registro exitoso",
    };
  } catch (error) {
    return {
      success: false,
      message: getTranslatedAuthError(error as Error, "Error al crear cuenta"),
    };
  }
};
