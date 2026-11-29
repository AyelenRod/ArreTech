import { FECHA_CORTE_MOCK, usuariosMock } from "../mocks";
import type { Usuario } from "../types";

export async function obtenerUsuarios(): Promise<Usuario[]> {
  return usuariosMock;
}

export async function obtenerFechaCorte(): Promise<string> {
  return FECHA_CORTE_MOCK;
}
