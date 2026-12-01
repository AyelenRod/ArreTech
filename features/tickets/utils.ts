import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { DatosFormulario, ErroresFormulario } from "@/components/ui/FormOverlay";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type { EstadoTicket, FiltrosTickets, KpisTickets, PiezaTicket, TabTickets, Ticket } from "./types";

export const TAMANO_PAGINA = 10;

export const estadosTicket: Record<EstadoTicket, { etiqueta: string; tono: Tono }> = {
  recibido: { etiqueta: "Recibido", tono: "neutro" },
  en_diagnostico: { etiqueta: "En diagnóstico", tono: "destacado" },
  en_reparacion: { etiqueta: "En reparación", tono: "primario" },
  esperando_pieza: { etiqueta: "Esperando pieza", tono: "advertencia" },
  terminado: { etiqueta: "Terminado", tono: "exito" },
  entregado: { etiqueta: "Entregado", tono: "neutro" },
  cancelado: { etiqueta: "Cancelado", tono: "peligro" },
};

export const TABS_TICKETS: TabTickets[] = ["todos", ...(Object.keys(estadosTicket) as EstadoTicket[])];

export const TIPOS_EQUIPO = ["Laptop", "Escritorio", "All-in-One", "Servidor", "Impresora", "Otro"];

export const LIMITES_NUEVO_TICKET = {
  modelo: 100,
  numeroSerie: 50,
  especificaciones: 150,
  falla: 1000,
};

export const FILTROS_INICIALES: FiltrosTickets = {
  busqueda: "",
  responsable: "",
  tipoEquipo: "",
  soloMios: false,
};

export function obtenerReferencia({ uuid }: Pick<Ticket, "uuid">): string {
  return uuid.slice(0, 8).toUpperCase();
}

export function rutaTicket({ uuid }: Pick<Ticket, "uuid">): string {
  return `/tickets/${uuid}`;
}

export function esTicketAbierto({ estado }: Pick<Ticket, "estado">): boolean {
  return estado !== "entregado" && estado !== "cancelado";
}

export function esEntregaVencida(ticket: Ticket, fechaCorte: string): boolean {
  return (
    ticket.fechaEntrega !== null &&
    esTicketAbierto(ticket) &&
    ticket.estado !== "terminado" &&
    Date.parse(ticket.fechaEntrega) < Date.parse(fechaCorte)
  );
}

export function ordenarTickets(tickets: Ticket[]): Ticket[] {
  return [...tickets].sort((a, b) => Date.parse(b.fechaCreacion) - Date.parse(a.fechaCreacion));
}

export function filtrarPorTab(tickets: Ticket[], tab: TabTickets): Ticket[] {
  return tab === "todos" ? tickets : tickets.filter((ticket) => ticket.estado === tab);
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarTickets(
  tickets: Ticket[],
  tab: TabTickets,
  filtros: FiltrosTickets,
  usuarioActual: string,
): Ticket[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return filtrarPorTab(tickets, tab).filter(
    (ticket) =>
      (!filtros.responsable || ticket.usuarioUuid === filtros.responsable) &&
      (!filtros.tipoEquipo || ticket.tipoEquipo === filtros.tipoEquipo) &&
      (!filtros.soloMios || ticket.usuarioUuid === usuarioActual) &&
      normalizar(
        `${obtenerReferencia(ticket)} ${ticket.clienteNombre} ${ticket.equipoModelo} ${ticket.numeroSerie ?? ""}`,
      ).includes(busqueda),
  );
}

function crearOpciones(pares: [string, string][]): OpcionSelect[] {
  return [...new Map(pares)]
    .map(([valor, etiqueta]) => ({ valor, etiqueta }))
    .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es-MX"));
}

export function obtenerOpcionesResponsable(tickets: Ticket[]): OpcionSelect[] {
  return crearOpciones(tickets.map((ticket) => [ticket.usuarioUuid, ticket.usuarioNombre]));
}

export function obtenerOpcionesTipoEquipo(tickets: Ticket[]): OpcionSelect[] {
  return crearOpciones(tickets.map((ticket) => [ticket.tipoEquipo, ticket.tipoEquipo]));
}

export function calcularKpisTickets(tickets: Ticket[]): KpisTickets {
  const contar = (...estados: EstadoTicket[]) => tickets.filter((ticket) => estados.includes(ticket.estado)).length;

  return {
    activos: tickets.filter(esTicketAbierto).length,
    enTaller: contar("en_diagnostico", "en_reparacion"),
    esperandoPieza: contar("esperando_pieza"),
    porEntregar: contar("terminado"),
  };
}

export function calcularImportePieza({ cantidad, precioUnitario }: PiezaTicket): number {
  return cantidad * precioUnitario;
}

export function calcularImportePiezas(piezas: PiezaTicket[]): number {
  return piezas.reduce((total, pieza) => total + calcularImportePieza(pieza), 0);
}

export function validarNuevoTicket({ equipoModelo, descripcionProblema }: DatosFormulario): ErroresFormulario {
  return {
    equipoModelo: equipoModelo ? undefined : "Escribe el equipo o modelo.",
    descripcionProblema: descripcionProblema ? undefined : "Describe la falla reportada.",
  };
}

export const columnasCsvTickets: ColumnaCsv<Ticket>[] = [
  { encabezado: "Referencia", valor: obtenerReferencia },
  { encabezado: "Fecha de ingreso", valor: (ticket) => formatearFechaHora(ticket.fechaCreacion) },
  { encabezado: "Cliente", valor: (ticket) => ticket.clienteNombre },
  { encabezado: "Tipo de equipo", valor: (ticket) => ticket.tipoEquipo },
  { encabezado: "Equipo", valor: (ticket) => ticket.equipoModelo },
  { encabezado: "Número de serie", valor: (ticket) => ticket.numeroSerie },
  { encabezado: "Falla reportada", valor: (ticket) => ticket.descripcionProblema },
  { encabezado: "Responsable", valor: (ticket) => ticket.usuarioNombre },
  { encabezado: "Estado", valor: (ticket) => estadosTicket[ticket.estado].etiqueta },
  {
    encabezado: "Fecha de entrega",
    valor: (ticket) => (ticket.fechaEntrega ? formatearFechaHora(ticket.fechaEntrega) : null),
  },
  { encabezado: "Total (MXN)", valor: (ticket) => ticket.costoTotal?.toFixed(2) },
];
