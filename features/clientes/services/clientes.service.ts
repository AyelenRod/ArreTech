import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Cliente } from "../types";
import { ordenarClientes } from "../utils";

export async function obtenerClientes(): Promise<ResultadoConsulta<Cliente[]>> {
  return consultarApi("/clientes", ordenarClientes);
}
