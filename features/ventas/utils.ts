import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Producto } from "@/features/inventario/types";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type {
  FiltrosVentas,
  KpisVentas,
  LineaCarrito,
  LineaCarritoCalculada,
  NuevaVenta,
  TabVentas,
  Venta,
} from "./types";

export const TAMANO_PAGINA = 10;

export const ETIQUETA_MOSTRADOR = "Venta de mostrador";

export const FILTROS_VENTAS_INICIALES: FiltrosVentas = { busqueda: "", vendedor: "" };

export const etiquetasTab: Record<TabVentas, string> = {
  todas: "Todas",
  con_cliente: "Con cliente",
  anonimas: "Anónimas",
};

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function redondearCentavos(valor: number): number {
  return Math.round(valor * 100) / 100;
}

export function obtenerReferencia(uuid: string): string {
  return `Ref. ${uuid.slice(0, 8)}`;
}

export function obtenerNombreCliente(venta: Pick<Venta, "clienteNombre">): string {
  return venta.clienteNombre ?? ETIQUETA_MOSTRADOR;
}

export function calcularImporte(cantidad: number, precioUnitario: number): number {
  return redondearCentavos(cantidad * precioUnitario);
}

export function ordenarVentas(ventas: Venta[]): Venta[] {
  return [...ventas].sort((a, b) => Date.parse(b.fechaCreacion) - Date.parse(a.fechaCreacion));
}

function perteneceATab(venta: Venta, tab: TabVentas): boolean {
  if (tab === "con_cliente") return venta.clienteUuid !== null;
  if (tab === "anonimas") return venta.clienteUuid === null;
  return true;
}

export function contarPorTab(ventas: Venta[]): Record<TabVentas, number> {
  return {
    todas: ventas.length,
    con_cliente: ventas.filter((venta) => perteneceATab(venta, "con_cliente")).length,
    anonimas: ventas.filter((venta) => perteneceATab(venta, "anonimas")).length,
  };
}

function textoBusqueda(venta: Venta): string {
  return normalizar(
    [
      venta.uuid,
      obtenerNombreCliente(venta),
      venta.usuarioNombre,
      ...venta.detalle.map((linea) => linea.productoNombre),
    ].join(" "),
  );
}

export function filtrarVentas(ventas: Venta[], tab: TabVentas, { busqueda, vendedor }: FiltrosVentas): Venta[] {
  const termino = normalizar(busqueda.trim().replace(/^ref\.?\s*/i, ""));
  return ventas.filter(
    (venta) =>
      perteneceATab(venta, tab) &&
      (!vendedor || venta.usuarioUuid === vendedor) &&
      (!termino || textoBusqueda(venta).includes(termino)),
  );
}

export function calcularKpisVentas(ventas: Venta[]): KpisVentas {
  const conteos = contarPorTab(ventas);
  return {
    numero: conteos.todas,
    importe: redondearCentavos(ventas.reduce((suma, venta) => suma + venta.total, 0)),
    conCliente: conteos.con_cliente,
    anonimas: conteos.anonimas,
  };
}

export function obtenerVendedores(ventas: Venta[]): OpcionSelect[] {
  const vendedores = new Map(ventas.map((venta) => [venta.usuarioUuid, venta.usuarioNombre]));
  return [...vendedores]
    .map(([valor, etiqueta]) => ({ valor, etiqueta }))
    .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es-MX"));
}

export function resumirProductos(venta: Venta): { primero: string; restantes: number } {
  return { primero: venta.detalle[0]?.productoNombre ?? "Sin productos", restantes: Math.max(0, venta.detalle.length - 1) };
}

export const columnasCsvVentas: ColumnaCsv<Venta>[] = [
  { encabezado: "Referencia", valor: (venta) => obtenerReferencia(venta.uuid) },
  { encabezado: "Fecha", valor: (venta) => formatearFechaHora(venta.fechaCreacion) },
  { encabezado: "Cliente", valor: (venta) => obtenerNombreCliente(venta) },
  {
    encabezado: "Productos",
    valor: (venta) => venta.detalle.map((linea) => `${linea.cantidad} x ${linea.productoNombre}`).join("; "),
  },
  { encabezado: "Vendedor", valor: (venta) => venta.usuarioNombre },
  { encabezado: "Total", valor: (venta) => venta.total.toFixed(2) },
];

export function estaAgotado(producto: Pick<Producto, "stockActual">): boolean {
  return producto.stockActual <= 0;
}

export function agregarAlCarrito(carrito: LineaCarrito[], producto: Producto): LineaCarrito[] {
  const existente = carrito.find((linea) => linea.productoUuid === producto.uuid);
  if (!existente) {
    return [...carrito, { productoUuid: producto.uuid, nombre: producto.nombre, precio: producto.precio, cantidad: "1" }];
  }
  const actual = Number.parseInt(existente.cantidad, 10);
  const siguiente = Number.isFinite(actual) && actual > 0 ? actual + 1 : 1;
  return carrito.map((linea) => (linea === existente ? { ...linea, cantidad: String(siguiente) } : linea));
}

export function cambiarCantidad(carrito: LineaCarrito[], productoUuid: string, cantidad: string): LineaCarrito[] {
  return carrito.map((linea) => (linea.productoUuid === productoUuid ? { ...linea, cantidad } : linea));
}

export function quitarDelCarrito(carrito: LineaCarrito[], productoUuid: string): LineaCarrito[] {
  return carrito.filter((linea) => linea.productoUuid !== productoUuid);
}

export function describirDisponibles(stock: number): string {
  return `${stock} ${stock === 1 ? "disponible" : "disponibles"}`;
}

function validarCantidadCarrito(texto: string, stock: number): string | undefined {
  const valor = texto.trim();
  if (!valor) return "Escribe la cantidad.";
  if (!/^\d+$/.test(valor)) return "Usa un número entero.";
  const cantidad = Number(valor);
  if (cantidad <= 0) return "Debe ser mayor que 0.";
  if (cantidad > stock) return stock > 0 ? `Solo hay ${describirDisponibles(stock)}.` : "Producto agotado.";
  return undefined;
}

/** Precio y stock salen del catálogo más reciente; si el producto ya no aparece, se usa lo capturado y stock 0. */
export function calcularCarrito(carrito: LineaCarrito[], productos: Producto[]): LineaCarritoCalculada[] {
  const porUuid = new Map(productos.map((producto) => [producto.uuid, producto]));
  return carrito.map((linea) => {
    const producto = porUuid.get(linea.productoUuid);
    const precio = producto?.precio ?? linea.precio;
    const stock = producto?.stockActual ?? 0;
    const error = validarCantidadCarrito(linea.cantidad, stock);
    return {
      ...linea,
      precio,
      stock,
      error,
      importe: error ? null : calcularImporte(Number(linea.cantidad), precio),
    };
  });
}

export function calcularTotalEstimado(lineas: LineaCarritoCalculada[]): number {
  return redondearCentavos(
    lineas.reduce((suma, linea) => suma + (linea.importe ?? 0), 0),
  );
}

export function contarPiezas(lineas: LineaCarritoCalculada[]): number {
  return lineas.reduce((suma, linea) => suma + (linea.error ? 0 : Number(linea.cantidad)), 0);
}

export function aNuevaVenta(clienteUuid: string | null, lineas: LineaCarrito[]): NuevaVenta {
  return {
    clienteUuid,
    items: lineas.map((linea) => ({ productoUuid: linea.productoUuid, cantidad: Number(linea.cantidad) })),
  };
}
