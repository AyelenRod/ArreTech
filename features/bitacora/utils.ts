import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type { EventoBitacora, FiltrosBitacora, KpisBitacora } from "./types";

export const TAMANO_PAGINA = 10;
export const TAB_TODOS = "";
const LARGO_REFERENCIA = 8;
export const SIN_DATO = "—";

export const FILTROS_INICIALES: FiltrosBitacora = {
  busqueda: "",
  usuario: "",
  accion: "",
};

export const entidadesBitacora: Record<string, { etiqueta: string; plural: string; tono: Tono }> = {
  usuario: { etiqueta: "Usuario", plural: "Usuarios", tono: "destacado" },
  producto: { etiqueta: "Producto", plural: "Productos", tono: "primario" },
  ticket: { etiqueta: "Ticket", plural: "Tickets", tono: "advertencia" },
  venta: { etiqueta: "Venta", plural: "Ventas", tono: "exito" },
  movimiento: { etiqueta: "Movimiento", plural: "Movimientos", tono: "neutro" },
};

const etiquetasAccion: Record<string, string> = {
  crear: "Creación",
  actualizar: "Actualización",
  eliminar: "Eliminación",
  registrar: "Registro",
  agregar_pieza: "Pieza agregada",
  quitar_pieza: "Pieza quitada",
};

export function obtenerEtiquetaAccion(accion: string): string {
  return etiquetasAccion[accion] ?? accion;
}

export function obtenerEtiquetaEntidad(entidad: string): string {
  return entidadesBitacora[entidad]?.etiqueta ?? entidad;
}

export function obtenerPluralEntidad(entidad: string): string {
  return entidadesBitacora[entidad]?.plural ?? entidad;
}

export function obtenerTonoEntidad(entidad: string): Tono {
  return entidadesBitacora[entidad]?.tono ?? "neutro";
}

export function obtenerReferencia(uuid: string): string {
  return uuid.slice(0, LARGO_REFERENCIA);
}

const formatoHora = new Intl.DateTimeFormat("es-MX", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Mexico_City",
});

export function formatearHora(fecha: string): string {
  return `${formatoHora.format(new Date(fecha))} h`;
}

export function ordenarEventos(eventos: EventoBitacora[]): EventoBitacora[] {
  return [...eventos].sort((a, b) => Date.parse(b.fecha) - Date.parse(a.fecha));
}

export function filtrarPorEntidad(eventos: EventoBitacora[], entidad: string): EventoBitacora[] {
  return entidad === TAB_TODOS ? eventos : eventos.filter((evento) => evento.entidad === entidad);
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarEventos(eventos: EventoBitacora[], tab: string, filtros: FiltrosBitacora): EventoBitacora[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return filtrarPorEntidad(eventos, tab).filter(
    (evento) =>
      (!filtros.usuario || evento.usuarioUuid === filtros.usuario) &&
      (!filtros.accion || evento.accion === filtros.accion) &&
      normalizar(`${evento.usuarioNombre ?? ""} ${evento.detalle ?? ""}`).includes(busqueda),
  );
}

export function obtenerOpcionesUsuario(eventos: EventoBitacora[]): OpcionSelect[] {
  const usuarios = new Map<string, string>();
  for (const { usuarioUuid, usuarioNombre } of eventos) {
    if (usuarioUuid) usuarios.set(usuarioUuid, usuarioNombre ?? `Ref. ${obtenerReferencia(usuarioUuid)}`);
  }
  return [...usuarios]
    .map(([valor, etiqueta]) => ({ valor, etiqueta }))
    .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es-MX"));
}

export function obtenerOpcionesAccion(eventos: EventoBitacora[]): OpcionSelect[] {
  const acciones = new Set([...Object.keys(etiquetasAccion), ...eventos.map((evento) => evento.accion)]);
  return [...acciones].map((valor) => ({ valor, etiqueta: obtenerEtiquetaAccion(valor) }));
}

export function calcularKpisBitacora(eventos: EventoBitacora[]): KpisBitacora {
  const conteoPorEntidad = new Map<string, number>();
  for (const { entidad } of eventos) {
    conteoPorEntidad.set(entidad, (conteoPorEntidad.get(entidad) ?? 0) + 1);
  }
  const [entidadFrecuente, eventosEntidadFrecuente] = [...conteoPorEntidad].reduce<[string | null, number]>(
    (mayor, actual) => (actual[1] > mayor[1] ? actual : mayor),
    [null, 0],
  );

  return {
    total: eventos.length,
    usuariosDistintos: new Set(eventos.flatMap((evento) => (evento.usuarioUuid ? [evento.usuarioUuid] : []))).size,
    entidadFrecuente,
    eventosEntidadFrecuente,
  };
}

export const columnasCsvBitacora: ColumnaCsv<EventoBitacora>[] = [
  { encabezado: "Fecha y hora", valor: (evento) => formatearFechaHora(evento.fecha) },
  { encabezado: "Usuario", valor: (evento) => evento.usuarioNombre },
  { encabezado: "Acción", valor: (evento) => obtenerEtiquetaAccion(evento.accion) },
  { encabezado: "Entidad", valor: (evento) => obtenerEtiquetaEntidad(evento.entidad) },
  { encabezado: "UUID de la entidad", valor: (evento) => evento.entidadUuid },
  { encabezado: "Detalle", valor: (evento) => evento.detalle },
];
