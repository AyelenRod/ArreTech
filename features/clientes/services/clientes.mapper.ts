import type { Cliente } from "../types";

export interface ClienteApi {
  uuid: string;
  nombre: string;
  telefono: string | null;
  correo: string | null;
}

export function aCliente({ uuid, nombre, telefono, correo }: ClienteApi): Cliente {
  return { uuid, nombre, telefono, correo };
}
