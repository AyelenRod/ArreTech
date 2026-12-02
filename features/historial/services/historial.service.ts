import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Operacion } from "../types";
import { ordenarOperaciones } from "../utils";
import { aOperacion, type OperacionApi } from "./historial.mapper";

export async function obtenerOperaciones(): Promise<ResultadoConsulta<Operacion[]>> {
  return consultarApi("/catalogo", (operaciones: OperacionApi[]) => ordenarOperaciones(operaciones.map(aOperacion)));
}
