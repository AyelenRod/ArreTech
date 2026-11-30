export interface EstadoSistema {
  enLinea: boolean;
  latenciaMs: number;
}

export interface Notificaciones {
  pendientes: number;
}

export async function obtenerEstadoSistema(): Promise<EstadoSistema> {
  return { enLinea: true, latenciaMs: 14 };
}

export async function obtenerNotificaciones(): Promise<Notificaciones> {
  return { pendientes: 3 };
}
