import "server-only";
import { ErrorApi } from "@/lib/api/cliente";
import type { Movimiento, NuevoMovimiento } from "../types";

export interface MovimientoApi {
  uuid: string;
  fecha_creacion: string;
  producto_uuid: string;
  producto_nombre: string;
  usuario_uuid: string;
  usuario_nombre: string;
  tipo_movimiento: string;
  cantidad: number | string;
  referencia: string | null;
}

const CAMPOS_OBLIGATORIOS = [
  "uuid",
  "fecha_creacion",
  "producto_uuid",
  "producto_nombre",
  "usuario_uuid",
  "usuario_nombre",
  "tipo_movimiento",
  "cantidad",
] as const;

/** Los campos están documentados pero no comprobados con un registro real: si cambian, se avisa en pantalla. */
export function aMovimiento(movimiento: MovimientoApi): Movimiento {
  const faltantes = CAMPOS_OBLIGATORIOS.filter((campo) => movimiento?.[campo] == null);
  const tipo = movimiento?.tipo_movimiento;
  if (faltantes.length > 0 || (tipo !== "entrada" && tipo !== "salida")) {
    const detalle = faltantes.length > 0 ? `faltan ${faltantes.join(", ")}` : `tipo_movimiento "${tipo}" no reconocido`;
    throw new ErrorApi(`La respuesta de movimientos no coincide con la documentada (${detalle}).`, 200);
  }
  return {
    uuid: movimiento.uuid,
    fechaCreacion: movimiento.fecha_creacion,
    productoUuid: movimiento.producto_uuid,
    productoNombre: movimiento.producto_nombre,
    usuarioUuid: movimiento.usuario_uuid,
    usuarioNombre: movimiento.usuario_nombre,
    tipo,
    cantidad: Number(movimiento.cantidad),
    referencia: movimiento.referencia || null,
  };
}

export function aSolicitudMovimiento({ productoUuid, tipo, cantidad, referencia }: NuevoMovimiento) {
  return { producto_uuid: productoUuid, tipo_movimiento: tipo, cantidad, referencia: referencia?.trim() || null };
}
