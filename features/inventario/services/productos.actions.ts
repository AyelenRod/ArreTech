"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { CambiosProducto, NuevoProducto, Producto } from "../types";
import { aProducto, aSolicitudCambiosProducto, aSolicitudProducto } from "./productos.mapper";

export async function crearProducto(datos: NuevoProducto): Promise<ResultadoAccion<Producto>> {
  return enviarApi("/productos", aSolicitudProducto(datos), aProducto);
}

export async function editarProducto(uuid: string, cambios: CambiosProducto): Promise<ResultadoAccion<Producto>> {
  return enviarApi(`/productos/${encodeURIComponent(uuid)}`, aSolicitudCambiosProducto(cambios), aProducto, "PATCH");
}
