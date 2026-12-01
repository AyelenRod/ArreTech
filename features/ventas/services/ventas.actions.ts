"use server";

import { obtenerProductos } from "@/features/inventario/services/productos.service";
import type { Producto } from "@/features/inventario/types";
import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion, ResultadoConsulta } from "@/lib/api/resultados";
import type { NuevaVenta, Venta } from "../types";
import { aSolicitudVenta, aVenta } from "./ventas.mapper";

export async function crearVenta(venta: NuevaVenta): Promise<ResultadoAccion<Venta>> {
  return enviarApi("/ventas", aSolicitudVenta(venta), aVenta);
}

export async function recargarProductos(): Promise<ResultadoConsulta<Producto[]>> {
  return obtenerProductos();
}
