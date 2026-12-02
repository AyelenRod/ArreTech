import type { EstadoTicket } from "@/features/tickets/types";

export type TipoOperacion = "ticket" | "venta";

export interface Operacion {
  tipo: TipoOperacion;
  uuid: string;
  fecha: string;
  clienteUuid: string | null;
  clienteNombre: string | null;
  usuarioUuid: string;
  usuarioNombre: string;
  monto: number | null;
  estado: EstadoTicket | null;
}

export type TabHistorial = "todos" | TipoOperacion;

export interface FiltrosHistorial {
  busqueda: string;
  responsable: string;
  estado: EstadoTicket | "";
}

export interface KpisHistorial {
  total: number;
  tickets: number;
  ventas: number;
  importeVentas: number;
}
