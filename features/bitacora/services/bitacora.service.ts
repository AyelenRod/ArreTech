import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { EventoBitacora } from "../types";
import { ordenarEventos } from "../utils";
import { aEventoBitacora, type EventoBitacoraApi } from "./bitacora.mapper";

export async function obtenerEventosBitacora(): Promise<ResultadoConsulta<EventoBitacora[]>> {
  return consultarApi("/bitacora", (eventos: EventoBitacoraApi[]) => ordenarEventos(eventos.map(aEventoBitacora)));
}
