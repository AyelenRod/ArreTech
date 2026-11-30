import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Producto } from "../types";
import { ordenarProductos } from "../utils";
import { aProducto, type ProductoApi } from "./productos.mapper";

export async function obtenerProductos(): Promise<ResultadoConsulta<Producto[]>> {
  return consultarApi("/productos", (productos: ProductoApi[]) => ordenarProductos(productos.map(aProducto)));
}
