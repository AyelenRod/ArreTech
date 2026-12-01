"use server";

import { redirect } from "next/navigation";
import { ErrorApi, solicitarApi } from "@/lib/api/cliente";
import type { ErrorOperacion, ResultadoConsulta } from "@/lib/api/resultados";
import { exigirToken } from "@/lib/auth/sesion";
import { RUTA_LOGIN } from "@/lib/auth/token";
import type { Movimiento, NuevoMovimiento } from "../types";
import { aMovimiento, aSolicitudMovimiento, type MovimientoApi } from "./movimientos.mapper";
import { obtenerMovimientos } from "./movimientos.service";

/** `movimiento` es null cuando el backend respondió 2xx pero con un cuerpo que no se pudo mapear. */
export type ResultadoCrearMovimiento = { ok: true; movimiento: Movimiento | null } | ({ ok: false } & ErrorOperacion);

const esExito = (estado: number) => estado >= 200 && estado < 300;

export async function crearMovimiento(datos: NuevoMovimiento): Promise<ResultadoCrearMovimiento> {
  const token = await exigirToken();
  let respuesta: unknown;
  try {
    respuesta = await solicitarApi("/movimientos", { metodo: "POST", cuerpo: aSolicitudMovimiento(datos), token });
  } catch (error) {
    if (!(error instanceof ErrorApi)) throw error;
    if (esExito(error.estado)) {
      console.warn(`POST /movimientos respondió ${error.estado} sin el sobre esperado:`, error.message);
      return { ok: true, movimiento: null };
    }
    if (error.estado === 401) redirect(RUTA_LOGIN);
    return { ok: false, codigo: error.codigo, mensaje: error.message };
  }

  try {
    return { ok: true, movimiento: aMovimiento(respuesta as MovimientoApi) };
  } catch (error) {
    console.warn("POST /movimientos respondió 2xx con un formato inesperado:", error instanceof Error ? error.message : error);
    return { ok: true, movimiento: null };
  }
}

export async function recargarMovimientos(): Promise<ResultadoConsulta<Movimiento[]>> {
  return obtenerMovimientos();
}
