import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Movimiento } from "../types";
import { ordenarMovimientos } from "../utils";
import { aMovimiento, type MovimientoApi } from "./movimientos.mapper";

export async function obtenerMovimientos(): Promise<ResultadoConsulta<Movimiento[]>> {
  return consultarApi("/movimientos", (movimientos: MovimientoApi[]) => ordenarMovimientos(movimientos.map(aMovimiento)));
}
