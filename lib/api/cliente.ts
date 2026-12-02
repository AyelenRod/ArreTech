import "server-only";
import { aCodigoError, type CodigoError } from "./resultados";

const URL_BASE = process.env.ARRETECH_API_URL ?? "https://arretech-backend.onrender.com";
const TIEMPO_MAXIMO_MS = 60_000;

interface RespuestaApi<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
}

export type MetodoEscritura = "POST" | "PATCH" | "DELETE";

interface OpcionesSolicitud {
  metodo?: "GET" | MetodoEscritura;
  cuerpo?: unknown;
  token?: string;
}

export class ErrorApi extends Error {
  constructor(
    mensaje: string,
    readonly estado: number,
    readonly codigo: CodigoError = "INTERNAL_ERROR",
  ) {
    super(mensaje);
    this.name = "ErrorApi";
  }
}

export async function solicitarApi<T>(
  ruta: string,
  { metodo = "GET", cuerpo, token }: OpcionesSolicitud = {},
): Promise<T> {
  let respuesta: Response;
  try {
    respuesta = await fetch(`${URL_BASE}/api/v1${ruta}`, {
      method: metodo,
      headers: {
        ...(cuerpo !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      cache: "no-store",
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    });
  } catch {
    throw new ErrorApi("No se pudo conectar con el servidor. Intenta de nuevo en unos momentos.", 0);
  }

  const contenido = (await respuesta.json().catch(() => null)) as RespuestaApi<T> | null;
  if (!respuesta.ok || !contenido?.success) {
    throw new ErrorApi(
      contenido?.error?.message ?? "El servidor respondió de forma inesperada.",
      respuesta.status,
      aCodigoError(contenido?.error?.code),
    );
  }
  return contenido.data as T;
}
