import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import { estadosTicket, obtenerReferencia, rutaTicket } from "@/features/tickets/utils";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type { FiltrosHistorial, KpisHistorial, Operacion, TabHistorial, TipoOperacion } from "./types";

export const TAMANO_PAGINA = 10;
export const RUTA_VENTAS = "/ventas";
export const CLIENTE_MOSTRADOR = "Venta de mostrador";

export const FILTROS_INICIALES: FiltrosHistorial = {
  busqueda: "",
  responsable: "",
  estado: "",
};

export const tiposOperacion: Record<TipoOperacion, { etiqueta: string; tono: Tono }> = {
  ticket: { etiqueta: "Ticket", tono: "primario" },
  venta: { etiqueta: "Venta", tono: "exito" },
};

export const tabsHistorial: Record<TabHistorial, string> = {
  todos: "Todos",
  ticket: "Tickets",
  venta: "Ventas",
};

export const opcionesEstado: OpcionSelect[] = Object.entries(estadosTicket).map(([valor, { etiqueta }]) => ({
  valor,
  etiqueta,
}));

export function rutaOperacion(operacion: Operacion): string {
  return operacion.tipo === "ticket" ? rutaTicket(operacion) : RUTA_VENTAS;
}

export function obtenerReferenciaOperacion(operacion: Operacion): string {
  return `Ref. ${obtenerReferencia(operacion)}`;
}

export function ordenarOperaciones(operaciones: Operacion[]): Operacion[] {
  return [...operaciones].sort((a, b) => Date.parse(b.fecha) - Date.parse(a.fecha));
}

export function filtrarPorTab(operaciones: Operacion[], tab: TabHistorial): Operacion[] {
  return tab === "todos" ? operaciones : operaciones.filter((operacion) => operacion.tipo === tab);
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarOperaciones(operaciones: Operacion[], tab: TabHistorial, filtros: FiltrosHistorial): Operacion[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return filtrarPorTab(operaciones, tab).filter(
    (operacion) =>
      (!filtros.responsable || operacion.usuarioUuid === filtros.responsable) &&
      (!filtros.estado || operacion.estado === filtros.estado) &&
      normalizar(
        `${obtenerReferencia(operacion)} ${operacion.clienteNombre ?? CLIENTE_MOSTRADOR} ${operacion.usuarioNombre}`,
      ).includes(busqueda),
  );
}

export function obtenerOpcionesResponsable(operaciones: Operacion[]): OpcionSelect[] {
  return [...new Map(operaciones.map((operacion) => [operacion.usuarioUuid, operacion.usuarioNombre]))]
    .map(([valor, etiqueta]) => ({ valor, etiqueta }))
    .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es-MX"));
}

export function calcularKpisHistorial(operaciones: Operacion[]): KpisHistorial {
  const ventas = filtrarPorTab(operaciones, "venta");

  return {
    total: operaciones.length,
    tickets: filtrarPorTab(operaciones, "ticket").length,
    ventas: ventas.length,
    importeVentas: ventas.reduce((total, venta) => total + (venta.monto ?? 0), 0),
  };
}

export const columnasCsvHistorial: ColumnaCsv<Operacion>[] = [
  { encabezado: "Tipo", valor: (operacion) => tiposOperacion[operacion.tipo].etiqueta },
  { encabezado: "Referencia", valor: obtenerReferencia },
  { encabezado: "Fecha", valor: (operacion) => formatearFechaHora(operacion.fecha) },
  { encabezado: "Cliente", valor: (operacion) => operacion.clienteNombre ?? CLIENTE_MOSTRADOR },
  { encabezado: "Responsable", valor: (operacion) => operacion.usuarioNombre },
  { encabezado: "Estado", valor: (operacion) => (operacion.estado ? estadosTicket[operacion.estado].etiqueta : null) },
  { encabezado: "Monto (MXN)", valor: (operacion) => operacion.monto?.toFixed(2) },
];
