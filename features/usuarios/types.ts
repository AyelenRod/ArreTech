import type { RolSistema } from "@/lib/mock-session";

export type EstatusUsuario = "activo" | "inactivo";

export type ModuloSistema =
  | "panel"
  | "tickets"
  | "ordenes"
  | "catalogo"
  | "clientes"
  | "analitica"
  | "usuarios"
  | "bitacora";

export interface Usuario {
  id: number;
  uuid: string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  rol: RolSistema;
  estatus: EstatusUsuario;
  fechaAlta: string;
  ultimoAcceso: string;
}

export type TabUsuarios = "todos" | "administradores" | "bodega" | "ventas" | "tecnicos";

export interface FiltrosUsuarios {
  busqueda: string;
  rol: RolSistema | "";
  estatus: EstatusUsuario | "";
  modulo: ModuloSistema | "";
}

export interface KpisUsuarios {
  total: number;
  activos: number;
  administradores: number;
  tecnicos: number;
}
