"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { NuevoTicket, Ticket } from "../types";
import { aSolicitudTicket, aTicket } from "./tickets.mapper";

export async function crearTicket(datos: NuevoTicket): Promise<ResultadoAccion<Ticket>> {
  return enviarApi("/tickets", aSolicitudTicket(datos), aTicket);
}
