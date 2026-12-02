import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Venta } from "../types";
import { ordenarVentas } from "../utils";
import { aVenta, type VentaApi } from "./ventas.mapper";

export async function obtenerVentas(): Promise<ResultadoConsulta<Venta[]>> {
  return consultarApi("/ventas", (ventas: VentaApi[]) => ordenarVentas(ventas.map(aVenta)));
}
