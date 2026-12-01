import "server-only";
import { obtenerClientes } from "@/features/clientes/services/clientes.service";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Tecnico, Ticket } from "../types";
import type { OpcionesCliente } from "../components/NuevoTicketDrawer";
import { ordenarTickets } from "../utils";
import { aTicket, type TicketApi } from "./tickets.mapper";

export async function obtenerTickets(): Promise<ResultadoConsulta<Ticket[]>> {
  return consultarApi("/tickets", (tickets: TicketApi[]) => ordenarTickets(tickets.map(aTicket)));
}

export async function obtenerOpcionesCliente(): Promise<OpcionesCliente> {
  const resultado = await obtenerClientes();
  if (resultado.estado !== "ok") return { opciones: [], error: resultado.mensaje };
  return { opciones: resultado.datos.map(({ uuid, nombre }) => ({ valor: uuid, etiqueta: nombre })) };
}

export async function obtenerTecnicos(): Promise<ResultadoConsulta<Tecnico[]>> {
  return consultarApi("/usuarios/tecnicos", (tecnicos: Tecnico[]) => tecnicos);
}

export async function obtenerTicket(uuid: string): Promise<ResultadoConsulta<Ticket>> {
  return consultarApi(`/tickets/${encodeURIComponent(uuid)}`, aTicket);
}
