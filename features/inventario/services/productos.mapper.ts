import type { CambiosProducto, NuevoProducto, Producto } from "../types";

export interface ProductoApi {
  uuid: string;
  nombre: string;
  descripcion: string | null;
  categoria: string | null;
  precio: number | string;
  stock_actual: number;
  stock_minimo: number;
}

export function aProducto({ stock_actual, stock_minimo, precio, ...producto }: ProductoApi): Producto {
  return { ...producto, precio: Number(precio), stockActual: stock_actual, stockMinimo: stock_minimo };
}

export function aSolicitudProducto({ stockActual, stockMinimo, ...producto }: NuevoProducto) {
  return { ...producto, stock_actual: stockActual, stock_minimo: stockMinimo };
}

/** Cuerpo de `PATCH /productos/{uuid}`: solo las claves presentes en `cambios`. */
export function aSolicitudCambiosProducto({ stockMinimo, ...cambios }: CambiosProducto) {
  return { ...cambios, ...(stockMinimo !== undefined && { stock_minimo: stockMinimo }) };
}
