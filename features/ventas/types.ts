export interface LineaVenta {
  uuid: string;
  productoUuid: string;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
}

export interface Venta {
  uuid: string;
  fechaCreacion: string;
  /** `null` en una venta de mostrador (anónima). */
  clienteUuid: string | null;
  clienteNombre: string | null;
  usuarioUuid: string;
  usuarioNombre: string;
  total: number;
  detalle: LineaVenta[];
}

/** Cuerpo de `POST /ventas`: precios y total los calcula el backend. */
export interface NuevaVenta {
  clienteUuid: string | null;
  items: { productoUuid: string; cantidad: number }[];
}

export type TabVentas = "todas" | "con_cliente" | "anonimas";

export interface FiltrosVentas {
  busqueda: string;
  vendedor: string;
}

export interface KpisVentas {
  numero: number;
  importe: number;
  conCliente: number;
  anonimas: number;
}

/** Línea del carrito: `cantidad` es el texto capturado para poder validarlo. */
export interface LineaCarrito {
  productoUuid: string;
  nombre: string;
  precio: number;
  cantidad: string;
}

export interface LineaCarritoCalculada extends LineaCarrito {
  stock: number;
  importe: number | null;
  error: string | undefined;
}
