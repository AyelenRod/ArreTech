import type { RolSistema } from "@/lib/mock-session";

export type AccionAuditoria = "acceso" | "creacion" | "actualizacion" | "denegado";

export type ModuloAuditoria = "sesiones" | "inventario" | "tickets" | "catalogo" | "permisos";

export type SeveridadAuditoria = "critico" | "informativo";

export interface ActorAuditoria {
  nombre: string;
  correo: string;
  rol: RolSistema;
}

export interface EventoAuditoria {
  folio: string;
  tipo: string;
  actor: ActorAuditoria;
  accion: AccionAuditoria;
  detalle: string;
  modulo: ModuloAuditoria;
  severidad: SeveridadAuditoria;
  fecha: string;
}

export type TabBitacora = "todos" | "sesiones" | "inventario" | "tickets" | "denegados";

export type PeriodoAuditoria = "hoy" | "semana" | "mes";

export interface FiltrosBitacora {
  busqueda: string;
  accion: AccionAuditoria | "";
  modulo: ModuloAuditoria | "";
  periodo: PeriodoAuditoria | "";
  soloCriticos: boolean;
}

export interface KpisBitacora {
  total: number;
  hoy: number;
  iniciosSesionHoy: number;
  criticosHoy: number;
}
