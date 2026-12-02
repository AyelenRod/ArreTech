"use server";

import { refresh } from "next/cache";
import { enviarApi } from "@/lib/api/con-sesion";
import type { MetodoEscritura } from "@/lib/api/cliente";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { ActualizacionTicket, NuevoTicket, Ticket } from "../types";
import { aSolicitudActualizacion, aSolicitudTicket, aTicket } from "./tickets.mapper";

function rutaApi(...segmentos: string[]): string {
  return ["/tickets", ...segmentos.map(encodeURIComponent)].join("/");
}

async function modificarTicket(ruta: string, cuerpo: unknown, metodo: MetodoEscritura): Promise<ResultadoAccion<Ticket>> {
  const resultado = await enviarApi(ruta, cuerpo, aTicket, metodo);
  if (resultado.ok) refresh();
  return resultado;
}

export async function crearTicket(datos: NuevoTicket): Promise<ResultadoAccion<Ticket>> {
  return enviarApi("/tickets", aSolicitudTicket(datos), aTicket);
}

export async function actualizarTicket(uuid: string, cambios: ActualizacionTicket): Promise<ResultadoAccion<Ticket>> {
  return modificarTicket(rutaApi(uuid), aSolicitudActualizacion(cambios), "PATCH");
}

export async function agregarPieza(
  uuid: string,
  productoUuid: string,
  cantidad: number,
): Promise<ResultadoAccion<Ticket>> {
  return modificarTicket(`${rutaApi(uuid)}/piezas`, { producto_uuid: productoUuid, cantidad }, "POST");
}

export async function quitarPieza(uuid: string, piezaUuid: string): Promise<ResultadoAccion<Ticket>> {
  return modificarTicket(`${rutaApi(uuid)}/piezas/${encodeURIComponent(piezaUuid)}`, undefined, "DELETE");
}

export async function cancelarTicket(uuid: string, piezasADevolver: string[]): Promise<ResultadoAccion<Ticket>> {
  for (const [devueltas, piezaUuid] of piezasADevolver.entries()) {
    const resultado = await quitarPieza(uuid, piezaUuid);
    if (!resultado.ok) {
      const avance = `Se devolvieron ${devueltas} de ${piezasADevolver.length} piezas y el ticket no se canceló.`;
      return { ...resultado, mensaje: `${resultado.mensaje}. ${avance}` };
    }
  }
  return actualizarTicket(uuid, { estado: "cancelado" });
}
