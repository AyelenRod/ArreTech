/** Enum `tipo_movimiento_enum` de la BD. */
export type TipoMovimiento = "entrada" | "salida";

/** Valores que guarda `productos.categoria` (varchar); son los grupos de los tabs. */
export type CategoriaProducto = "Refacciones" | "Equipos" | "Consumibles" | "Accesorios";

/** Derivado de `stock_actual` y `stock_minimo`; no es columna. */
export type NivelStock = "optimo" | "bajo" | "critico";

export interface Producto {
  uuid: string;
  nombre: string;
  descripcion: string | null;
  categoria: string | null;
  precio: number;
  stockActual: number;
  stockMinimo: number;
}

export type NuevoProducto = Omit<Producto, "uuid">;

export interface Movimiento {
  uuid: string;
  fechaCreacion: string;
  productoUuid: string;
  productoNombre: string;
  usuarioUuid: string;
  usuarioNombre: string;
  tipo: TipoMovimiento;
  cantidad: number;
  referencia: string | null;
}

export interface NuevoMovimiento {
  productoUuid: string;
  tipo: TipoMovimiento;
  cantidad: number;
  referencia: string | null;
}

export interface FiltrosCatalogo {
  busqueda: string;
  nivel: NivelStock | "";
}

export interface KpisCatalogo {
  total: number;
  optimo: number;
  bajo: number;
  critico: number;
  agotados: number;
}

export type TabMovimientos = "todos" | "entradas" | "salidas";

export interface FiltrosMovimientos {
  busqueda: string;
  producto: string;
  usuario: string;
}

export interface KpisMovimientos {
  total: number;
  entradas: number;
  unidadesEntrada: number;
  salidas: number;
  unidadesSalida: number;
  productos: number;
}
