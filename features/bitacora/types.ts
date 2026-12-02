export interface EventoBitacora {
  uuid: string;
  usuarioUuid: string | null;
  usuarioNombre: string | null;
  accion: string;
  entidad: string;
  entidadUuid: string;
  detalle: string | null;
  fecha: string;
}

export interface FiltrosBitacora {
  busqueda: string;
  usuario: string;
  accion: string;
}

export interface KpisBitacora {
  total: number;
  usuariosDistintos: number;
  entidadFrecuente: string | null;
  eventosEntidadFrecuente: number;
}
