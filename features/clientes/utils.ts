import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFecha } from "@/lib/format";
import type { Cliente, EstatusCliente, FiltrosClientes, KpisClientes, TabClientes, TipoCliente } from "./types";

export const TAMANO_PAGINA = 3;

export const FILTROS_INICIALES: FiltrosClientes = {
  busqueda: "",
  tipo: "",
  ciudad: "",
  estatus: "",
  soloNuevos: false,
};

export const tiposCliente: Record<TipoCliente, { etiqueta: string; regimen: string; tono: Tono }> = {
  particular: { etiqueta: "Particular", regimen: "Persona física", tono: "neutro" },
  empresa: { etiqueta: "Empresa", regimen: "Persona moral", tono: "peligro" },
};

export const etiquetasEstatus: Record<EstatusCliente, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
};

export const tabsClientes: Record<TabClientes, { etiqueta: string; incluye: (cliente: Cliente) => boolean }> = {
  todos: { etiqueta: "Todos", incluye: () => true },
  particulares: { etiqueta: "Particulares", incluye: (cliente) => cliente.tipo === "particular" },
  empresas: { etiqueta: "Empresas", incluye: (cliente) => cliente.tipo === "empresa" },
  con_tickets: { etiqueta: "Con tickets activos", incluye: (cliente) => cliente.ticketsActivos > 0 },
  inactivos: { etiqueta: "Inactivos", incluye: (cliente) => cliente.estatus === "inactivo" },
};

export const opcionesTipo: OpcionSelect[] = Object.entries(tiposCliente).map(([valor, { etiqueta }]) => ({
  valor,
  etiqueta,
}));

export const opcionesEstatus: OpcionSelect[] = Object.entries(etiquetasEstatus).map(([valor, etiqueta]) => ({
  valor,
  etiqueta,
}));

export function obtenerOpcionesCiudad(clientes: Cliente[]): OpcionSelect[] {
  return [...new Set(clientes.map((cliente) => cliente.ciudad))]
    .sort((a, b) => a.localeCompare(b, "es-MX"))
    .map((ciudad) => ({ valor: ciudad, etiqueta: ciudad }));
}

export function obtenerFolioCliente({ id }: Pick<Cliente, "id">): string {
  return `CLI-${String(id).padStart(3, "0")}`;
}

function esNuevoDelMes(cliente: Cliente, fechaCorte: string): boolean {
  return cliente.fechaAlta.slice(0, 7) === fechaCorte.slice(0, 7);
}

export function calcularKpisClientes(clientes: Cliente[], fechaCorte: string): KpisClientes {
  const nuevos = clientes.filter((cliente) => esNuevoDelMes(cliente, fechaCorte));

  return {
    total: clientes.length,
    activos: clientes.filter((cliente) => cliente.estatus === "activo").length,
    empresas: clientes.filter(tabsClientes.empresas.incluye).length,
    nuevosDelMes: nuevos.length,
    nuevosConTickets: nuevos.filter(tabsClientes.con_tickets.incluye).length,
  };
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarClientes(
  clientes: Cliente[],
  tab: TabClientes,
  filtros: FiltrosClientes,
  fechaCorte: string,
): Cliente[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return clientes.filter(
    (cliente) =>
      tabsClientes[tab].incluye(cliente) &&
      (!filtros.tipo || cliente.tipo === filtros.tipo) &&
      (!filtros.ciudad || cliente.ciudad === filtros.ciudad) &&
      (!filtros.estatus || cliente.estatus === filtros.estatus) &&
      (!filtros.soloNuevos || esNuevoDelMes(cliente, fechaCorte)) &&
      normalizar(`${cliente.nombre} ${cliente.correo} ${cliente.telefono} ${cliente.rfc}`).includes(busqueda),
  );
}

export const columnasCsvClientes: ColumnaCsv<Cliente>[] = [
  { encabezado: "Folio", valor: obtenerFolioCliente },
  { encabezado: "Nombre", valor: (cliente) => cliente.nombre },
  { encabezado: "Correo", valor: (cliente) => cliente.correo },
  { encabezado: "Teléfono", valor: (cliente) => cliente.telefono },
  { encabezado: "RFC", valor: (cliente) => cliente.rfc },
  { encabezado: "Ciudad", valor: (cliente) => cliente.ciudad },
  { encabezado: "Tipo", valor: (cliente) => tiposCliente[cliente.tipo].etiqueta },
  { encabezado: "Estatus", valor: (cliente) => etiquetasEstatus[cliente.estatus] },
  { encabezado: "Tickets", valor: (cliente) => cliente.totalTickets },
  { encabezado: "Última compra", valor: (cliente) => formatearFecha(cliente.ultimaCompra.fecha) },
];
