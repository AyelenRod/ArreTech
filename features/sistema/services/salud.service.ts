import "server-only";
import { connection } from "next/server";
import type { EstadoSistema } from "../types";

const URL_BASE = process.env.ARRETECH_API_URL ?? "https://arretech-backend.onrender.com";
const TIEMPO_MAXIMO_MS = 8_000;

export async function obtenerEstadoSistema(): Promise<EstadoSistema> {
  await connection();
  const inicio = performance.now();
  try {
    const respuesta = await fetch(`${URL_BASE}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    });
    const latenciaMs = Math.round(performance.now() - inicio);
    const cuerpo = (await respuesta.json().catch(() => null)) as { status?: unknown } | null;
    if (!respuesta.ok || cuerpo?.status !== "ok") return { estado: "error" };
    return { estado: "en_linea", latenciaMs };
  } catch {
    return { estado: "sin_respuesta" };
  }
}
