import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type {
  AccionAuditoria,
  EventoAuditoria,
  FiltrosBitacora,
  KpisBitacora,
  ModuloAuditoria,
  PeriodoAuditoria,
  SeveridadAuditoria,
  TabBitacora,
} from "./types";

export const TAMANO_PAGINA = 3;

export const FILTROS_INICIALES: FiltrosBitacora = {
  busqueda: "",
  accion: "",
  modulo: "",
  periodo: "",
  soloCriticos: false,
};

export const etiquetasAccion: Record<AccionAuditoria, string> = {
  acceso: "Acceso",
  creacion: "Creación",
  actualizacion: "Actualización",
  denegado: "Acceso denegado",
};

export const modulosAuditoria: Record<ModuloAuditoria, { etiqueta: string; tono: Tono }> = {
  sesiones: { etiqueta: "Sesiones", tono: "neutro" },
  inventario: { etiqueta: "Inventario", tono: "peligro" },
  tickets: { etiqueta: "Tickets", tono: "peligro" },
  catalogo: { etiqueta: "Catálogo", tono: "neutro" },
  permisos: { etiqueta: "Permisos", tono: "peligro" },
};

export const etiquetasSeveridad: Record<SeveridadAuditoria, string> = {
  critico: "Crítico",
  informativo: "Informativo",
};

const periodos: Record<PeriodoAuditoria, { etiqueta: string; dias: number }> = {
  hoy: { etiqueta: "Hoy", dias: 1 },
  semana: { etiqueta: "Últimos 7 días", dias: 7 },
  mes: { etiqueta: "Últimos 30 días", dias: 30 },
};

export const tabsBitacora: Record<TabBitacora, { etiqueta: string; incluye: (evento: EventoAuditoria) => boolean }> = {
  todos: { etiqueta: "Todos", incluye: () => true },
  sesiones: { etiqueta: "Inicios de sesión", incluye: (evento) => evento.accion === "acceso" },
  inventario: { etiqueta: "Inventario", incluye: (evento) => evento.modulo === "inventario" },
  tickets: { etiqueta: "Tickets", incluye: (evento) => evento.modulo === "tickets" },
  denegados: { etiqueta: "Accesos denegados", incluye: (evento) => evento.accion === "denegado" },
};

export const opcionesAccion: OpcionSelect[] = Object.entries(etiquetasAccion).map(([valor, etiqueta]) => ({
  valor,
  etiqueta,
}));

export const opcionesModulo: OpcionSelect[] = Object.entries(modulosAuditoria).map(([valor, { etiqueta }]) => ({
  valor,
  etiqueta,
}));

export const opcionesPeriodo: OpcionSelect[] = Object.entries(periodos).map(([valor, { etiqueta }]) => ({
  valor,
  etiqueta,
}));

const formatoDia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City" });

const formatoHora = new Intl.DateTimeFormat("es-MX", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Mexico_City",
});

export function formatearHora(fecha: string): string {
  return `${formatoHora.format(new Date(fecha))} h`;
}

function estaEnPeriodo(fecha: string, periodo: PeriodoAuditoria, fechaCorte: string): boolean {
  const diasTranscurridos =
    (Date.parse(formatoDia.format(new Date(fechaCorte))) - Date.parse(formatoDia.format(new Date(fecha)))) /
    86_400_000;

  return diasTranscurridos < periodos[periodo].dias;
}

export function calcularKpisBitacora(eventos: EventoAuditoria[], fechaCorte: string): KpisBitacora {
  const deHoy = eventos.filter((evento) => estaEnPeriodo(evento.fecha, "hoy", fechaCorte));

  return {
    total: eventos.length,
    hoy: deHoy.length,
    iniciosSesionHoy: deHoy.filter(tabsBitacora.sesiones.incluye).length,
    criticosHoy: deHoy.filter((evento) => evento.severidad === "critico").length,
  };
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarEventos(
  eventos: EventoAuditoria[],
  tab: TabBitacora,
  filtros: FiltrosBitacora,
  fechaCorte: string,
): EventoAuditoria[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return eventos.filter(
    (evento) =>
      tabsBitacora[tab].incluye(evento) &&
      (!filtros.accion || evento.accion === filtros.accion) &&
      (!filtros.modulo || evento.modulo === filtros.modulo) &&
      (!filtros.soloCriticos || evento.severidad === "critico") &&
      (!filtros.periodo || estaEnPeriodo(evento.fecha, filtros.periodo, fechaCorte)) &&
      normalizar(
        `${evento.folio} ${evento.actor.nombre} ${evento.actor.correo} ${etiquetasAccion[evento.accion]} ${evento.detalle} ${modulosAuditoria[evento.modulo].etiqueta}`,
      ).includes(busqueda),
  );
}

export const columnasCsvBitacora: ColumnaCsv<EventoAuditoria>[] = [
  { encabezado: "Evento", valor: (evento) => evento.folio },
  { encabezado: "Tipo", valor: (evento) => evento.tipo },
  { encabezado: "Usuario", valor: (evento) => evento.actor.nombre },
  { encabezado: "Correo", valor: (evento) => evento.actor.correo },
  { encabezado: "Rol", valor: (evento) => evento.actor.rol },
  { encabezado: "Acción", valor: (evento) => etiquetasAccion[evento.accion] },
  { encabezado: "Detalle", valor: (evento) => evento.detalle },
  { encabezado: "Módulo", valor: (evento) => modulosAuditoria[evento.modulo].etiqueta },
  { encabezado: "Severidad", valor: (evento) => etiquetasSeveridad[evento.severidad] },
  { encabezado: "Fecha y hora", valor: (evento) => formatearFechaHora(evento.fecha) },
];
