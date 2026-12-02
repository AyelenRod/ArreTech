import "server-only";
import { redirect } from "next/navigation";
import { exigirToken } from "../auth/sesion";
import { RUTA_LOGIN } from "../auth/token";
import { ErrorApi, solicitarApi, type MetodoEscritura } from "./cliente";
import type { ErrorOperacion, ResultadoAccion, ResultadoConsulta } from "./resultados";

function interpretarError(error: unknown): ErrorOperacion {
  if (!(error instanceof ErrorApi)) throw error;
  if (error.estado === 401) redirect(RUTA_LOGIN);
  return { codigo: error.codigo, mensaje: error.message };
}

export async function consultarApi<Respuesta, Datos>(
  ruta: string,
  transformar: (respuesta: Respuesta) => Datos,
): Promise<ResultadoConsulta<Datos>> {
  const token = await exigirToken();
  try {
    return { estado: "ok", datos: transformar(await solicitarApi<Respuesta>(ruta, { token })) };
  } catch (error) {
    const detalle = interpretarError(error);
    return { estado: detalle.codigo === "FORBIDDEN" ? "sin_permiso" : "error", ...detalle };
  }
}

export async function enviarApi<Respuesta, Datos>(
  ruta: string,
  cuerpo: unknown,
  transformar: (respuesta: Respuesta) => Datos,
  metodo: MetodoEscritura = "POST",
): Promise<ResultadoAccion<Datos>> {
  const token = await exigirToken();
  try {
    const respuesta = await solicitarApi<Respuesta>(ruta, { metodo, cuerpo, token });
    return { ok: true, datos: transformar(respuesta) };
  } catch (error) {
    return { ok: false, ...interpretarError(error) };
  }
}
