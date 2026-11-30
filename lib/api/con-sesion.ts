import "server-only";
import { redirect } from "next/navigation";
import { exigirToken } from "../auth/sesion";
import { RUTA_LOGIN } from "../auth/token";
import { ErrorApi, solicitarApi } from "./cliente";
import type { ResultadoAccion, ResultadoConsulta } from "./resultados";

const MENSAJE_SIN_PERMISO = "Tu cuenta no tiene permiso para realizar esta acción.";

function interpretarError(error: unknown): ErrorApi {
  if (!(error instanceof ErrorApi)) throw error;
  if (error.estado === 401) redirect(RUTA_LOGIN);
  return error;
}

export async function consultarApi<Respuesta, Datos>(
  ruta: string,
  transformar: (respuesta: Respuesta) => Datos,
): Promise<ResultadoConsulta<Datos>> {
  const token = await exigirToken();
  try {
    return { estado: "ok", datos: transformar(await solicitarApi<Respuesta>(ruta, { token })) };
  } catch (error) {
    const { estado, message } = interpretarError(error);
    return estado === 403 ? { estado: "sin_permiso" } : { estado: "error", mensaje: message };
  }
}

export async function enviarApi<Respuesta, Datos>(
  ruta: string,
  cuerpo: unknown,
  transformar: (respuesta: Respuesta) => Datos,
): Promise<ResultadoAccion<Datos>> {
  const token = await exigirToken();
  try {
    const respuesta = await solicitarApi<Respuesta>(ruta, { metodo: "POST", cuerpo, token });
    return { ok: true, datos: transformar(respuesta) };
  } catch (error) {
    const { estado, message } = interpretarError(error);
    return { ok: false, mensaje: estado === 403 ? MENSAJE_SIN_PERMISO : message };
  }
}
