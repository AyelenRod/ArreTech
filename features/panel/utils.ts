import type { Tono } from "@/components/ui/tonos";
import type { Producto } from "@/features/inventario/types";
import type { EstadoTicket, Ticket } from "@/features/tickets/types";
import { esTicketAbierto, obtenerReferencia } from "@/features/tickets/utils";
import type { AlertaStock, NivelStock, ResumenInventario, TabTicketsActivos } from "./types";

export const MAXIMO_ALERTAS = 6;
export const TAMANO_PAGINA = 5;

export const nivelesStock: Record<NivelStock, { etiqueta: string; tono: Tono }> = {
  suficiente: { etiqueta: "Stock suficiente", tono: "exito" },
  bajo: { etiqueta: "Stock bajo", tono: "advertencia" },
  agotado: { etiqueta: "Agotado", tono: "peligro" },
};

export const gruposTickets: Record<TabTicketsActivos, { etiqueta: string; estados: EstadoTicket[] }> = {
  todos: { etiqueta: "Todos", estados: [] },
  recibidos: { etiqueta: "Recibidos", estados: ["recibido"] },
  taller: { etiqueta: "En taller", estados: ["en_diagnostico", "en_reparacion"] },
  espera: { etiqueta: "Esperando pieza", estados: ["esperando_pieza"] },
  porEntregar: { etiqueta: "Por entregar", estados: ["terminado"] },
};

export function obtenerNivelStock({ stockActual, stockMinimo }: Pick<Producto, "stockActual" | "stockMinimo">): NivelStock {
  if (stockActual >= stockMinimo) return "suficiente";
  return stockActual === 0 ? "agotado" : "bajo";
}

export function calcularResumenInventario(productos: Producto[]): ResumenInventario {
  const contar = (nivel: NivelStock) => productos.filter((producto) => obtenerNivelStock(producto) === nivel).length;
  const suficientes = contar("suficiente");

  return {
    total: productos.length,
    suficientes,
    bajos: contar("bajo"),
    agotados: contar("agotado"),
    cobertura: productos.length === 0 ? 0 : suficientes / productos.length,
  };
}

export function obtenerAlertas(productos: Producto[]): AlertaStock[] {
  return productos
    .flatMap((producto): AlertaStock[] => {
      const nivel = obtenerNivelStock(producto);
      return nivel === "suficiente" ? [] : [{ producto, nivel, faltante: producto.stockMinimo - producto.stockActual }];
    })
    .sort(
      (a, b) =>
        Number(b.nivel === "agotado") - Number(a.nivel === "agotado") ||
        b.faltante - a.faltante ||
        a.producto.nombre.localeCompare(b.producto.nombre, "es-MX"),
    );
}

export function obtenerTicketsActivos(tickets: Ticket[]): Ticket[] {
  return tickets.filter(esTicketAbierto);
}

export function filtrarPorGrupo(tickets: Ticket[], grupo: TabTicketsActivos): Ticket[] {
  const { estados } = gruposTickets[grupo];
  return estados.length === 0 ? tickets : tickets.filter((ticket) => estados.includes(ticket.estado));
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function coincideBusqueda(ticket: Ticket, busqueda: string): boolean {
  return normalizar(`${obtenerReferencia(ticket)} ${ticket.clienteNombre} ${ticket.equipoModelo}`).includes(
    normalizar(busqueda.trim()),
  );
}
