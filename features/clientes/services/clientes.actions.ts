"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { Cliente, NuevoCliente } from "../types";

export async function crearCliente({ nombre, telefono, correo }: NuevoCliente): Promise<ResultadoAccion<Cliente>> {
  return enviarApi("/clientes", { nombre, telefono, correo }, (cliente: Cliente) => cliente);
}
