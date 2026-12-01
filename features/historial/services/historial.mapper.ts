import type { EstadoTicket } from "@/features/tickets/types";
import type { Operacion, TipoOperacion } from "../types";

export interface OperacionApi {
  tipo: TipoOperacion;
  uuid: string;
  fecha: string;
  cliente_uuid: string | null;
  cliente_nombre: string | null;
  usuario_uuid: string;
  usuario_nombre: string;
  monto: number | string | null;
  estado: EstadoTicket | null;
}

export function aOperacion(operacion: OperacionApi): Operacion {
  return {
    tipo: operacion.tipo,
    uuid: operacion.uuid,
    fecha: operacion.fecha,
    clienteUuid: operacion.cliente_uuid,
    clienteNombre: operacion.cliente_nombre,
    usuarioUuid: operacion.usuario_uuid,
    usuarioNombre: operacion.usuario_nombre,
    monto: operacion.monto === null ? null : Number(operacion.monto),
    estado: operacion.estado,
  };
}
