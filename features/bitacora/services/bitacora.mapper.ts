import type { EventoBitacora } from "../types";

export interface EventoBitacoraApi {
  uuid: string;
  usuario_uuid: string | null;
  usuario_nombre: string | null;
  accion: string;
  entidad: string;
  entidad_uuid: string;
  detalle: string | null;
  fecha: string;
}

export function aEventoBitacora({
  usuario_uuid,
  usuario_nombre,
  entidad_uuid,
  detalle,
  ...evento
}: EventoBitacoraApi): EventoBitacora {
  return {
    ...evento,
    usuarioUuid: usuario_uuid ?? null,
    usuarioNombre: usuario_nombre ?? null,
    entidadUuid: entidad_uuid,
    detalle: detalle ?? null,
  };
}
