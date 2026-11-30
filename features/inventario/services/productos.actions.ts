"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { NuevoProducto, Producto } from "../types";
import { aProducto, aSolicitudProducto } from "./productos.mapper";

export async function crearProducto(datos: NuevoProducto): Promise<ResultadoAccion<Producto>> {
  return enviarApi("/productos", aSolicitudProducto(datos), aProducto);
}
