export const COOKIE_TOKEN = "arretech_token";
export const COOKIE_USUARIO = "arretech_usuario";
export const RUTA_LOGIN = "/login";

interface ContenidoToken {
  exp?: number;
  rol?: string;
}

function leerContenido(token: string): ContenidoToken {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (caracter) => caracter.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as ContenidoToken;
  } catch {
    return {};
  }
}

export function obtenerExpiracion(token: string): Date | null {
  const { exp } = leerContenido(token);
  return exp ? new Date(exp * 1000) : null;
}

export function obtenerRolToken(token: string): string | undefined {
  return leerContenido(token).rol;
}

export function esTokenVigente(token: string | undefined): boolean {
  const expiracion = token ? obtenerExpiracion(token) : null;
  return expiracion !== null && expiracion.getTime() > Date.now();
}
