import { eventosMock, FECHA_CORTE_MOCK } from "../mocks";
import type { EventoAuditoria } from "../types";

export async function obtenerEventos(): Promise<EventoAuditoria[]> {
  return eventosMock;
}

export async function obtenerFechaCorte(): Promise<string> {
  return FECHA_CORTE_MOCK;
}
