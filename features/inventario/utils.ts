import type { ColumnaCsv } from "@/lib/csv";
import type { Tono } from "@/components/ui/tonos";
import type {
  CambiosProducto,
  CategoriaProducto,
  FiltrosCatalogo,
  FiltrosMovimientos,
  KpisCatalogo,
  KpisMovimientos,
  Movimiento,
  NivelStock,
  NuevoProducto,
  Producto,
  TabMovimientos,
  TipoMovimiento,
} from "./types";

export const TAMANO_PAGINA = 10;

/** Límites de las columnas: `integer` de PostgreSQL y `decimal(10,2)`. */
const MAXIMO_ENTERO = 2_147_483_647;
const MAXIMO_PRECIO = 99_999_999.99;

const CATEGORIAS: CategoriaProducto[] = ["Refacciones", "Equipos", "Consumibles", "Accesorios"];

export const etiquetasNivel: Record<NivelStock, string> = {
  agotado: "Agotado",
  bajo: "Stock bajo",
  suficiente: "Stock suficiente",
};

export const tonosNivel: Record<NivelStock, Tono> = {
  agotado: "peligro",
  bajo: "advertencia",
  suficiente: "exito",
};

export const etiquetasTipo: Record<TipoMovimiento, string> = {
  entrada: "Entrada",
  salida: "Salida",
};

export const FILTROS_CATALOGO_INICIALES: FiltrosCatalogo = {
  busqueda: "",
  nivel: "",
};

export const FILTROS_MOVIMIENTOS_INICIALES: FiltrosMovimientos = {
  busqueda: "",
  producto: "",
  usuario: "",
};

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function coincide(termino: string, textos: (string | null | undefined)[]): boolean {
  return textos.some((texto) => texto && normalizar(texto).includes(termino));
}

export function formatearUnidades(cantidad: number): string {
  return `${cantidad.toLocaleString("es-MX")} ${Math.abs(cantidad) === 1 ? "ud." : "uds."}`;
}

/* ---------- Catálogo ---------- */

/** Guía del backend §0.5: la alerta es `stock_actual < stock_minimo`. Sin existencias es "agotado" aunque el mínimo sea 0. */
export function obtenerNivelStock(producto: Pick<Producto, "stockActual" | "stockMinimo">): NivelStock {
  if (producto.stockActual === 0) return "agotado";
  if (esStockBajo(producto)) return "bajo";
  return "suficiente";
}

export const TAB_TODOS = "";

export function ordenarProductos(productos: Producto[]): Producto[] {
  return [...productos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es-MX"));
}

export function obtenerCategorias(productos: Producto[]): string[] {
  const categorias = productos.flatMap((producto) => (producto.categoria ? [producto.categoria] : []));
  return [...new Set(categorias)].sort((a, b) => a.localeCompare(b, "es-MX"));
}

export function filtrarPorCategoria(productos: Producto[], categoria: string): Producto[] {
  return categoria === TAB_TODOS ? productos : productos.filter((producto) => producto.categoria === categoria);
}

export function filtrarProductos(productos: Producto[], categoria: string, filtros: FiltrosCatalogo): Producto[] {
  const termino = normalizar(filtros.busqueda.trim());
  return filtrarPorCategoria(productos, categoria).filter((producto) => {
    if (filtros.nivel && obtenerNivelStock(producto) !== filtros.nivel) return false;
    if (!termino) return true;
    return coincide(termino, [producto.nombre, producto.categoria, producto.descripcion]);
  });
}

export function calcularKpisCatalogo(productos: Producto[]): KpisCatalogo {
  const kpis: KpisCatalogo = { total: productos.length, suficiente: 0, bajo: 0, agotado: 0 };
  for (const producto of productos) kpis[obtenerNivelStock(producto)] += 1;
  return kpis;
}

export function opcionesCategoria(actual?: string | null): { valor: string; etiqueta: string }[] {
  const categorias: string[] = actual && !CATEGORIAS.some((c) => c === actual) ? [...CATEGORIAS, actual] : CATEGORIAS;
  return categorias.map((categoria) => ({ valor: categoria, etiqueta: categoria }));
}

const textoONulo = (texto: string | null | undefined) => texto?.trim() || null;

/** Solo los campos que difieren del producto original; `{}` si no hubo cambios. */
export function calcularCambiosProducto(original: Producto, editado: Omit<NuevoProducto, "stockActual">): CambiosProducto {
  const cambios: CambiosProducto = {};
  if (editado.nombre.trim() !== original.nombre.trim()) cambios.nombre = editado.nombre.trim();
  if (textoONulo(editado.descripcion) !== textoONulo(original.descripcion)) cambios.descripcion = textoONulo(editado.descripcion);
  if (textoONulo(editado.categoria) !== textoONulo(original.categoria)) cambios.categoria = textoONulo(editado.categoria);
  if (editado.precio !== original.precio) cambios.precio = editado.precio;
  if (editado.stockMinimo !== original.stockMinimo) cambios.stockMinimo = editado.stockMinimo;
  return cambios;
}

const CAMPOS_VACIABLES = ["descripcion", "categoria"] as const;
export type CampoVaciable = (typeof CAMPOS_VACIABLES)[number];

export const etiquetasCampoVaciable: Record<CampoVaciable, string> = {
  descripcion: "la descripción",
  categoria: "la categoría",
};

/** Campos enviados como `null` que el backend devolvió con valor: los ignoró en lugar de vaciarlos. */
export function obtenerCamposNoVaciados(cambios: CambiosProducto, respuesta: Producto): CampoVaciable[] {
  return CAMPOS_VACIABLES.filter((campo) => campo in cambios && cambios[campo] === null && respuesta[campo] !== null);
}

const PATRON_PRECIO = /^\d+(?:\.\d{1,2})?$/;
const PATRON_ENTERO = /^\d+$/;

export function validarPrecio(valor: string): string | undefined {
  const texto = valor.trim().replace(/,/g, "");
  if (!texto) return undefined;
  if (texto.startsWith("-")) return "El precio no puede ser negativo.";
  if (!PATRON_PRECIO.test(texto)) return "Escribe un precio válido, con hasta 2 decimales (ej. 899.50).";
  if (Number(texto) > MAXIMO_PRECIO) return "El precio no puede superar $99,999,999.99.";
  return undefined;
}

export function leerPrecio(valor: string): number {
  return Number(valor.trim().replace(/,/g, ""));
}

/** Para `stock_actual` y `stock_minimo`: CHECK ≥ 0. */
export function validarEnteroNoNegativo(valor: string, campo: string): string | undefined {
  const texto = valor.trim();
  if (!texto) return undefined;
  if (texto.startsWith("-")) return `El ${campo} no puede ser negativo.`;
  if (!PATRON_ENTERO.test(texto)) return `El ${campo} debe ser un número entero, sin decimales.`;
  if (Number(texto) > MAXIMO_ENTERO) return `El ${campo} es demasiado grande.`;
  return undefined;
}

export const columnasCsvProductos: ColumnaCsv<Producto>[] = [
  { encabezado: "Producto", valor: (p) => p.nombre },
  { encabezado: "Descripción", valor: (p) => p.descripcion },
  { encabezado: "Categoría", valor: (p) => p.categoria },
  { encabezado: "Precio (MXN)", valor: (p) => p.precio.toFixed(2) },
  { encabezado: "Stock actual", valor: (p) => p.stockActual },
  { encabezado: "Stock mínimo", valor: (p) => p.stockMinimo },
  { encabezado: "Nivel de stock", valor: (p) => etiquetasNivel[obtenerNivelStock(p)] },
];

/* ---------- Movimientos ---------- */

export function ordenarMovimientos(movimientos: Movimiento[]): Movimiento[] {
  return [...movimientos].sort((a, b) => Date.parse(b.fechaCreacion) - Date.parse(a.fechaCreacion));
}

/** Cantidad con signo según el tipo: la BD guarda siempre `cantidad > 0`. */
export function cantidadConSigno(movimiento: { tipo: TipoMovimiento; cantidad: number }): number {
  return movimiento.tipo === "entrada" ? movimiento.cantidad : -movimiento.cantidad;
}

export function stockTrasMovimiento(stockActual: number, tipo: TipoMovimiento, cantidad: number): number {
  return stockActual + cantidadConSigno({ tipo, cantidad });
}

const tipoPorTab: Record<TabMovimientos, TipoMovimiento | null> = {
  todos: null,
  entradas: "entrada",
  salidas: "salida",
};

function cumpleTabMovimientos(movimiento: Movimiento, tab: TabMovimientos): boolean {
  const tipo = tipoPorTab[tab];
  return tipo === null || movimiento.tipo === tipo;
}

export function contarPorTabMovimientos(movimientos: Movimiento[]): Record<TabMovimientos, number> {
  const tabs = Object.keys(tipoPorTab) as TabMovimientos[];
  return Object.fromEntries(
    tabs.map((tab) => [tab, movimientos.filter((movimiento) => cumpleTabMovimientos(movimiento, tab)).length]),
  ) as Record<TabMovimientos, number>;
}

export function filtrarMovimientos(
  movimientos: Movimiento[],
  tab: TabMovimientos,
  filtros: FiltrosMovimientos,
): Movimiento[] {
  const termino = normalizar(filtros.busqueda.trim());
  return movimientos.filter((movimiento) => {
    if (!cumpleTabMovimientos(movimiento, tab)) return false;
    if (filtros.producto && movimiento.productoUuid !== filtros.producto) return false;
    if (filtros.usuario && movimiento.usuarioUuid !== filtros.usuario) return false;
    if (!termino) return true;
    return coincide(termino, [movimiento.productoNombre, movimiento.referencia, movimiento.usuarioNombre]);
  });
}

export function calcularKpisMovimientos(movimientos: Movimiento[]): KpisMovimientos {
  const kpis: KpisMovimientos = {
    total: movimientos.length,
    entradas: 0,
    unidadesEntrada: 0,
    salidas: 0,
    unidadesSalida: 0,
    productos: new Set(movimientos.map((movimiento) => movimiento.productoUuid)).size,
  };
  for (const movimiento of movimientos) {
    if (movimiento.tipo === "entrada") {
      kpis.entradas += 1;
      kpis.unidadesEntrada += movimiento.cantidad;
    } else {
      kpis.salidas += 1;
      kpis.unidadesSalida += movimiento.cantidad;
    }
  }
  return kpis;
}

function opcionesUnicas(pares: [valor: string, etiqueta: string][]): { valor: string; etiqueta: string }[] {
  return [...new Map(pares).entries()]
    .map(([valor, etiqueta]) => ({ valor, etiqueta }))
    .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es-MX"));
}

export function obtenerOpcionesProducto(movimientos: Movimiento[]) {
  return opcionesUnicas(movimientos.map((m) => [m.productoUuid, m.productoNombre]));
}

export function obtenerOpcionesUsuario(movimientos: Movimiento[]) {
  return opcionesUnicas(movimientos.map((m) => [m.usuarioUuid, m.usuarioNombre]));
}

/** Guía del backend §0.5: hay stock bajo cuando `stock_actual < stock_minimo`. */
export function esStockBajo(producto: Pick<Producto, "stockActual" | "stockMinimo">): boolean {
  return producto.stockActual < producto.stockMinimo;
}

export function obtenerStockBajoConSalidas(productos: Producto[], movimientos: Movimiento[]): Producto[] {
  const conSalidas = new Set(movimientos.filter((m) => m.tipo === "salida").map((m) => m.productoUuid));
  return productos.filter((producto) => conSalidas.has(producto.uuid) && esStockBajo(producto));
}

/** CHECK `chk_movimientos_cantidad_positiva` y `chk_productos_stock_actual_no_negativo`. */
export function validarCantidad(
  valor: string,
  tipo: TipoMovimiento | null,
  producto: Pick<Producto, "nombre" | "stockActual"> | undefined,
): string | undefined {
  const texto = valor.trim();
  if (!texto) return undefined;
  if (texto.startsWith("-")) return "Escribe la cantidad sin signo; el tipo de movimiento indica si suma o resta.";
  if (!PATRON_ENTERO.test(texto)) return "La cantidad debe ser un número entero, sin decimales.";
  const cantidad = Number(texto);
  if (cantidad <= 0) return "La cantidad debe ser mayor que 0.";
  if (cantidad > MAXIMO_ENTERO) return "La cantidad es demasiado grande.";
  if (tipo === "salida" && producto && cantidad > producto.stockActual) {
    return producto.stockActual === 0
      ? `${producto.nombre} no tiene existencias; no se puede registrar una salida.`
      : `Solo hay ${formatearUnidades(producto.stockActual)} de ${producto.nombre}; no puedes sacar más.`;
  }
  return undefined;
}

export const columnasCsvMovimientos: ColumnaCsv<Movimiento>[] = [
  { encabezado: "Fecha", valor: (m) => m.fechaCreacion },
  { encabezado: "Producto", valor: (m) => m.productoNombre },
  { encabezado: "Tipo", valor: (m) => etiquetasTipo[m.tipo] },
  { encabezado: "Cantidad", valor: (m) => cantidadConSigno(m) },
  { encabezado: "Referencia", valor: (m) => m.referencia },
  { encabezado: "Registró", valor: (m) => m.usuarioNombre },
];
