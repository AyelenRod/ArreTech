export const COOKIE_TOKEN = "arretech_token";
export const COOKIE_USUARIO = "arretech_usuario";
export const RUTA_LOGIN = "/login";

export function obtenerExpiracion(token: string): Date | null {
  try {
    const contenido = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(contenido)) as { exp?: number };
    return exp ? new Date(exp * 1000) : null;
  } catch {
    return null;
  }
}

export function esTokenVigente(token: string | undefined): boolean {
  const expiracion = token ? obtenerExpiracion(token) : null;
  return expiracion !== null && expiracion.getTime() > Date.now();
}
