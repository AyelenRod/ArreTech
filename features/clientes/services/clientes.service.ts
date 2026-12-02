import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Cliente } from "../types";
import { ordenarClientes } from "../utils";
import { aCliente, type ClienteApi } from "./clientes.mapper";

export async function obtenerClientes(): Promise<ResultadoConsulta<Cliente[]>> {
  return consultarApi("/clientes", (clientes: ClienteApi[]) => ordenarClientes(clientes.map(aCliente)));
}
