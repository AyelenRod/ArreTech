"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { ActualizacionTicket, NuevoTicket, Ticket } from "../types";
import { aSolicitudActualizacion, aSolicitudTicket, aTicket } from "./tickets.mapper";

function rutaApi(...segmentos: string[]): string {
  return ["/tickets", ...segmentos.map(encodeURIComponent)].join("/");
}

export async function crearTicket(datos: NuevoTicket): Promise<ResultadoAccion<Ticket>> {
  return enviarApi("/tickets", aSolicitudTicket(datos), aTicket);
}

export async function actualizarTicket(uuid: string, cambios: ActualizacionTicket): Promise<ResultadoAccion<Ticket>> {
  return enviarApi(rutaApi(uuid), aSolicitudActualizacion(cambios), aTicket, "PATCH");
}

export async function agregarPieza(
  uuid: string,
  productoUuid: string,
  cantidad: number,
): Promise<ResultadoAccion<Ticket>> {
  return enviarApi(rutaApi(uuid, "piezas"), { producto_uuid: productoUuid, cantidad }, aTicket);
}

export async function quitarPieza(uuid: string, piezaUuid: string): Promise<ResultadoAccion<Ticket>> {
  return enviarApi(rutaApi(uuid, "piezas", piezaUuid), undefined, aTicket, "DELETE");
}
