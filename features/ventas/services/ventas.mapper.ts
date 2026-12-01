import type { NuevaVenta, Venta } from "../types";

interface LineaVentaApi {
  uuid: string;
  producto_uuid: string;
  producto_nombre: string;
  cantidad: number;
  precio_unitario: number | string;
}

export interface VentaApi {
  uuid: string;
  fecha_creacion: string;
  cliente_uuid: string | null;
  cliente_nombre: string | null;
  usuario_uuid: string;
  usuario_nombre: string;
  total: number | string;
  detalle: LineaVentaApi[];
}

export function aVenta(venta: VentaApi): Venta {
  return {
    uuid: venta.uuid,
    fechaCreacion: venta.fecha_creacion,
    clienteUuid: venta.cliente_uuid,
    clienteNombre: venta.cliente_nombre,
    usuarioUuid: venta.usuario_uuid,
    usuarioNombre: venta.usuario_nombre,
    total: Number(venta.total),
    detalle: venta.detalle.map((linea) => ({
      uuid: linea.uuid,
      productoUuid: linea.producto_uuid,
      productoNombre: linea.producto_nombre,
      cantidad: linea.cantidad,
      precioUnitario: Number(linea.precio_unitario),
    })),
  };
}

export function aSolicitudVenta({ clienteUuid, items }: NuevaVenta) {
  return {
    cliente_uuid: clienteUuid,
    items: items.map(({ productoUuid, cantidad }) => ({ producto_uuid: productoUuid, cantidad })),
  };
}
