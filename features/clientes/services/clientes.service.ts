import { clientesMock, FECHA_CORTE_MOCK } from "../mocks";
import type { Cliente } from "../types";

export async function obtenerClientes(): Promise<Cliente[]> {
  return clientesMock;
}

export async function obtenerFechaCorte(): Promise<string> {
  return FECHA_CORTE_MOCK;
}
