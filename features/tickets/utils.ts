import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { DatosFormulario, ErroresFormulario } from "@/components/ui/FormOverlay";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type {
  ActualizacionTicket,
  EstadoTicket,
  FiltrosTickets,
  KpisTickets,
  PiezaTicket,
  TabTickets,
  Ticket,
} from "./types";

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

export const transicionesEstado: Record<EstadoTicket, readonly EstadoTicket[]> = {
  recibido: ["en_diagnostico", "cancelado"],
  en_diagnostico: ["en_reparacion", "esperando_pieza", "cancelado"],
  en_reparacion: ["terminado", "esperando_pieza", "cancelado"],
  esperando_pieza: ["en_reparacion", "cancelado"],
  terminado: ["entregado", "cancelado"],
  entregado: [],
  cancelado: [],
};

export const accionesEstado: Partial<Record<EstadoTicket, string>> = {
  en_diagnostico: "Iniciar diagnóstico",
  en_reparacion: "Pasar a reparación",
  esperando_pieza: "Marcar en espera de pieza",
  terminado: "Marcar como terminado",
  entregado: "Marcar como entregado",
};

export function puedeTransicionar(origen: EstadoTicket, destino: EstadoTicket): boolean {
  return transicionesEstado[origen].includes(destino);
}

export function obtenerTransiciones(estado: EstadoTicket, puedeGestionarRecepcion: boolean): EstadoTicket[] {
  return transicionesEstado[estado].filter(
    (destino) => destino !== "cancelado" && (destino !== "entregado" || puedeGestionarRecepcion),
  );
}

export const SIN_TECNICO = "Sin técnico asignado";

export function obtenerNombreTecnico({ tecnicoNombre }: Pick<Ticket, "tecnicoNombre">): string {
  return tecnicoNombre ?? SIN_TECNICO;
}

const PATRON_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PATRON_IMPORTE = /^\d+(?:\.\d{1,2})?$/;
const PATRON_ENTERO = /^\d+$/;
const MAXIMO_IMPORTE = 99_999_999.99;

export function esUuid(valor: string): boolean {
  return PATRON_UUID.test(valor);
}

export function aValorFechaLocal(iso: string | null): string {
  if (!iso) return "";
  const fecha = new Date(iso);
  return new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

function leerImporte(valor: string): number {
  return Number(valor.replace(/,/g, ""));
}

export function validarImporte(valor: string): string | undefined {
  const texto = valor.trim().replace(/,/g, "");
  if (!texto) return undefined;
  if (!PATRON_IMPORTE.test(texto)) return "Escribe un importe válido, sin signo y con hasta 2 decimales.";
  if (Number(texto) > MAXIMO_IMPORTE) return "El importe es demasiado grande.";
  return undefined;
}

export function validarCantidadPieza(valor: string, existencia: number | undefined): string | undefined {
  const texto = valor.trim();
  if (!texto) return undefined;
  if (!PATRON_ENTERO.test(texto) || Number(texto) < 1) return "Escribe un número entero mayor que 0.";
  if (existencia !== undefined && Number(texto) > existencia) return `Solo hay ${existencia} en existencia.`;
  return undefined;
}

export function validarEdicionTicket({ descripcionProblema, costoManoObra }: DatosFormulario): ErroresFormulario {
  return {
    descripcionProblema: descripcionProblema ? undefined : "Describe la falla reportada.",
    costoManoObra: validarImporte(costoManoObra),
  };
}

export function obtenerCambios(ticket: Ticket, datos: DatosFormulario): ActualizacionTicket {
  const cambios: ActualizacionTicket = {};
  const costoManoObra = leerImporte(datos.costoManoObra || "0");

  if (datos.descripcionProblema !== ticket.descripcionProblema.trim()) {
    cambios.descripcionProblema = datos.descripcionProblema;
  }
  if (costoManoObra !== ticket.costoManoObra) cambios.costoManoObra = costoManoObra;
  if (datos.evidencias !== (ticket.evidencias ?? "").trim()) cambios.evidencias = datos.evidencias;
  if (datos.fechaEntrega !== aValorFechaLocal(ticket.fechaEntrega)) {
    cambios.fechaEntrega = datos.fechaEntrega ? new Date(datos.fechaEntrega).toISOString() : null;
  }
  return cambios;
}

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
      (!filtros.responsable || ticket.tecnicoUuid === filtros.responsable) &&
      (!filtros.tipoEquipo || ticket.tipoEquipo === filtros.tipoEquipo) &&
      (!filtros.soloMios || ticket.tecnicoUuid === usuarioActual) &&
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
  return crearOpciones(
    tickets.flatMap(({ tecnicoUuid, tecnicoNombre }) =>
      tecnicoUuid ? [[tecnicoUuid, tecnicoNombre ?? SIN_TECNICO] satisfies [string, string]] : [],
    ),
  );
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
  { encabezado: "Abrió", valor: (ticket) => ticket.usuarioAperturaNombre },
  { encabezado: "Técnico", valor: (ticket) => ticket.tecnicoNombre },
  { encabezado: "Estado", valor: (ticket) => estadosTicket[ticket.estado].etiqueta },
  {
    encabezado: "Fecha de entrega",
    valor: (ticket) => (ticket.fechaEntrega ? formatearFechaHora(ticket.fechaEntrega) : null),
  },
  { encabezado: "Total (MXN)", valor: (ticket) => ticket.costoTotal?.toFixed(2) },
];
