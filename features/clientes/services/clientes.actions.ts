"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { CambiosCliente, Cliente, NuevoCliente } from "../types";
import { aCliente } from "./clientes.mapper";

export async function crearCliente({ nombre, telefono, correo }: NuevoCliente): Promise<ResultadoAccion<Cliente>> {
  return enviarApi("/clientes", { nombre, telefono, correo }, aCliente);
}

export async function actualizarCliente(uuid: string, cambios: CambiosCliente): Promise<ResultadoAccion<Cliente>> {
  return enviarApi(`/clientes/${encodeURIComponent(uuid)}`, cambios, aCliente, "PATCH");
}
