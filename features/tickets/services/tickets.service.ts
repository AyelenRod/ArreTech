import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Tecnico, Ticket } from "../types";
import { ordenarTickets } from "../utils";
import { aTicket, type TicketApi } from "./tickets.mapper";

export async function obtenerTickets(): Promise<ResultadoConsulta<Ticket[]>> {
  return consultarApi("/tickets", (tickets: TicketApi[]) => ordenarTickets(tickets.map(aTicket)));
}

export async function obtenerTecnicos(): Promise<ResultadoConsulta<Tecnico[]>> {
  return consultarApi("/usuarios/tecnicos", (tecnicos: Tecnico[]) => tecnicos);
}

export async function obtenerTicket(uuid: string): Promise<ResultadoConsulta<Ticket>> {
  return consultarApi(`/tickets/${encodeURIComponent(uuid)}`, aTicket);
}
