/**
 * Traducciones para mensajes de error del better-auth
 * Mapea mensajes de error en inglés a español latinoamericano
 */

export const authErrorTranslations: Record<string, string> = {
  // Errores de credenciales
  "Invalid credentials": "Credenciales inválidas",
  "Invalid email or password": "Correo electrónico o contraseña inválidos",
  "Email or password is incorrect":
    "Correo electrónico o contraseña incorrectos",
  "Invalid email": "Correo electrónico inválido",
  "Invalid password": "Contraseña inválida",

  // Errores de usuario
  "User not found": "Usuario no encontrado",
  "User already exists": "El usuario ya existe",
  "Email already exists": "Este correo electrónico ya está en uso",
  "Account not found": "Cuenta no encontrada",
  "Account already exists": "La cuenta ya existe",

  // Errores de contraseña
  "Password is required": "La contraseña es obligatoria",
  "Password must be at least 8 characters":
    "La contraseña debe tener al menos 8 caracteres",
  "Password too weak": "Contraseña muy débil",
  "Passwords do not match": "Las contraseñas no coinciden",
  "Invalid password format": "Formato de contraseña inválido",

  // Errores de correo electrónico
  "Email is required": "El correo electrónico es obligatorio",
  "Invalid email format": "Formato de correo electrónico inválido",
  "Email already in use": "El correo electrónico ya está en uso",
  "Email verification required":
    "Verificación de correo electrónico obligatoria",

  // Errores de autenticación
  Unauthorized: "No autorizado",
  "Access denied": "Acceso denegado",
  "Session expired": "Sesión expirada",
  "Invalid session": "Sesión inválida",
  "Authentication failed": "Fallo en la autenticación",
  "Token expired": "Token expirado",
  "Invalid token": "Token inválido",

  // Errores de OAuth/Google
  "OAuth authentication failed": "Fallo en la autenticación OAuth",
  "Google authentication failed": "Fallo en la autenticación con Google",
  "OAuth provider error": "Error en el proveedor OAuth",
  "Social login failed": "Fallo en el inicio de sesión social",

  // Errores de red/conexión
  "Network error": "Error de red",
  "Connection failed": "Fallo en la conexión",
  "Server error": "Error del servidor",
  "Internal server error": "Error interno del servidor",
  "Service unavailable": "Servicio no disponible",

  // Errores de validación
  "Validation failed": "Fallo en la validación",
  "Invalid input": "Entrada inválida",
  "Required field missing": "Campo obligatorio ausente",
  "Invalid format": "Formato inválido",

  // Errores de límite de velocidad
  "Too many requests": "Demasiados intentos",
  "Rate limit exceeded": "Límite de intentos excedido",
  "Too many login attempts": "Demasiados intentos de inicio de sesión",

  // Errores genéricos
  "Something went wrong": "Algo salió mal",
  "An error occurred": "Ocurrió un error",
  "Unknown error": "Error desconocido",
  "Operation failed": "La operación falló",
  "Request failed": "La solicitud falló",

  // Mensajes específicos del better-auth
  "User creation failed": "Fallo al crear usuario",
  "Login failed": "Fallo en el inicio de sesión",
  "Registration failed": "Fallo en el registro",
  "Account creation failed": "Fallo al crear cuenta",
  "Sign up failed": "Fallo en el registro",
  "Sign in failed": "Fallo en el inicio de sesión",
  "Logout failed": "Fallo al cerrar sesión",

  // Mensajes de éxito (para referencia)
  "Login successful": "Inicio de sesión realizado exitosamente",
  "Registration successful": "Registro realizado exitosamente",
  "Account created successfully": "Cuenta creada exitosamente",
  "Sign up successful": "Registro realizado exitosamente",
  "Sign in successful": "Inicio de sesión realizado exitosamente",
};

/**
 * Traduce un mensaje de error del better-auth al español
 * @param errorMessage - Mensaje de error en inglés
 * @returns Mensaje traducido al español o el mensaje original si no encuentra traducción
 */
export function translateAuthError(errorMessage: string): string {
  if (!errorMessage) return "Error desconocido";

  // Remove espacios extra y convierte a lowercase para comparación
  const normalizedMessage = errorMessage.trim();

  // Intenta encontrar la traducción exacta
  if (authErrorTranslations[normalizedMessage]) {
    return authErrorTranslations[normalizedMessage];
  }

  // Intenta encontrar por palabras clave (fallback)
  const lowerMessage = normalizedMessage.toLowerCase();

  if (lowerMessage.includes("invalid credentials")) {
    return "Credenciales inválidas";
  }
  if (lowerMessage.includes("user not found")) {
    return "Usuario no encontrado";
  }
  if (
    lowerMessage.includes("email already exists") ||
    lowerMessage.includes("email already in use")
  ) {
    return "Este correo electrónico ya está en uso";
  }
  if (lowerMessage.includes("password") && lowerMessage.includes("required")) {
    return "La contraseña es obligatoria";
  }
  if (lowerMessage.includes("email") && lowerMessage.includes("required")) {
    return "El correo electrónico es obligatorio";
  }
  if (lowerMessage.includes("invalid email")) {
    return "Correo electrónico inválido";
  }
  if (lowerMessage.includes("invalid password")) {
    return "Contraseña inválida";
  }
  if (lowerMessage.includes("authentication failed")) {
    return "Fallo en la autenticación";
  }
  if (lowerMessage.includes("network error")) {
    return "Error de red";
  }
  if (lowerMessage.includes("server error")) {
    return "Error del servidor";
  }
  if (lowerMessage.includes("unauthorized")) {
    return "No autorizado";
  }
  if (lowerMessage.includes("session expired")) {
    return "Sesión expirada";
  }
  if (lowerMessage.includes("google") && lowerMessage.includes("failed")) {
    return "Fallo en la autenticación con Google";
  }
  if (lowerMessage.includes("oauth") && lowerMessage.includes("failed")) {
    return "Fallo en la autenticación OAuth";
  }
  if (lowerMessage.includes("too many requests")) {
    return "Demasiados intentos";
  }
  if (lowerMessage.includes("validation failed")) {
    return "Fallo en la validación";
  }

  // Si no encuentra traducción, retorna el mensaje original
  return normalizedMessage;
}

/**
 * Función utilitaria para mostrar error traducido en el toast
 * @param error - Objeto de error o string
 * @param defaultMessage - Mensaje por defecto en caso de no poder traducir
 * @returns Mensaje traducido
 */
export function getTranslatedAuthError(
  error: string | Error | Record<string, unknown> | null | undefined,
  defaultMessage: string = "Error desconocido"
): string {
  if (!error) return defaultMessage;

  // Si es string, traduce directamente
  if (typeof error === "string") {
    return translateAuthError(error);
  }

  // Si es objeto de error, intenta extraer el mensaje
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return translateAuthError(error.message);
  }

  // Si es objeto con propiedad error.message (estándar del better-auth)
  if (
    typeof error === "object" &&
    error !== null &&
    "error" in error &&
    typeof error.error === "object" &&
    error.error !== null &&
    "message" in error.error &&
    typeof error.error.message === "string"
  ) {
    return translateAuthError(error.error.message);
  }

  // Si es objeto con propiedad error (string)
  if (
    typeof error === "object" &&
    error !== null &&
    "error" in error &&
    typeof error.error === "string"
  ) {
    return translateAuthError(error.error);
  }

  return defaultMessage;
}
