import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import type { ColumnaCsv } from "@/lib/csv";
import { formatearFechaHora } from "@/lib/format";
import type { RolSistema } from "@/lib/mock-session";
import type { EstatusUsuario, FiltrosUsuarios, KpisUsuarios, ModuloSistema, TabUsuarios, Usuario } from "./types";

export const TAMANO_PAGINA = 3;

export const FILTROS_INICIALES: FiltrosUsuarios = {
  busqueda: "",
  rol: "",
  estatus: "",
  modulo: "",
};

export const etiquetasModulo: Record<ModuloSistema, string> = {
  panel: "Panel de Control",
  tickets: "Tickets de servicio",
  ordenes: "Órdenes de reparación",
  catalogo: "Catálogo y Refacciones",
  clientes: "Clientes",
  analitica: "Analítica y KPIs",
  usuarios: "Usuarios y Roles",
  bitacora: "Bitácora de auditoría",
};

export const rolesUsuario: Record<
  RolSistema,
  { etiqueta: string; alcance: string; tono: Tono; modulos: ModuloSistema[] }
> = {
  Administrador: {
    etiqueta: "Administrador",
    alcance: "Acceso total",
    tono: "peligro",
    modulos: Object.keys(etiquetasModulo) as ModuloSistema[],
  },
  Bodega: {
    etiqueta: "Bodega",
    alcance: "Inventario y movimientos",
    tono: "peligro",
    modulos: ["panel", "ordenes", "catalogo"],
  },
  "Ventas / Caja": {
    etiqueta: "Ventas",
    alcance: "Cajas y mostrador",
    tono: "neutro",
    modulos: ["panel", "tickets", "catalogo", "clientes"],
  },
  Técnico: {
    etiqueta: "Técnico",
    alcance: "Diagnóstico y reparación",
    tono: "neutro",
    modulos: ["panel", "tickets", "ordenes"],
  },
};

export const etiquetasEstatus: Record<EstatusUsuario, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
};

export const tabsUsuarios: Record<TabUsuarios, { etiqueta: string; rol: RolSistema | null }> = {
  todos: { etiqueta: "Todos", rol: null },
  administradores: { etiqueta: "Administradores", rol: "Administrador" },
  bodega: { etiqueta: "Bodega", rol: "Bodega" },
  ventas: { etiqueta: "Ventas", rol: "Ventas / Caja" },
  tecnicos: { etiqueta: "Técnicos", rol: "Técnico" },
};

function crearOpciones(etiquetas: Record<string, string>): OpcionSelect[] {
  return Object.entries(etiquetas).map(([valor, etiqueta]) => ({ valor, etiqueta }));
}

export const opcionesRol: OpcionSelect[] = Object.entries(rolesUsuario).map(([valor, { etiqueta }]) => ({
  valor,
  etiqueta,
}));

export const opcionesEstatus = crearOpciones(etiquetasEstatus);

export const opcionesModulo = crearOpciones(etiquetasModulo);

export function obtenerFolioUsuario({ id }: Pick<Usuario, "id">): string {
  return `USR-${String(id).padStart(3, "0")}`;
}

export function obtenerNombreCompleto({ nombre, apellido }: Pick<Usuario, "nombre" | "apellido">): string {
  return `${nombre} ${apellido}`;
}

const tiempoRelativo = new Intl.RelativeTimeFormat("es-MX", { numeric: "always" });

export function formatearTiempoTranscurrido(fecha: string, fechaCorte: string): string {
  const minutos = Math.round((Date.parse(fechaCorte) - Date.parse(fecha)) / 60_000);
  const horas = Math.floor(minutos / 60);
  const texto =
    minutos < 60
      ? tiempoRelativo.format(-minutos, "minute")
      : horas < 24
        ? tiempoRelativo.format(-horas, "hour")
        : tiempoRelativo.format(-Math.floor(horas / 24), "day");

  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function filtrarPorTab(usuarios: Usuario[], tab: TabUsuarios): Usuario[] {
  const { rol } = tabsUsuarios[tab];
  return rol ? usuarios.filter((usuario) => usuario.rol === rol) : usuarios;
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarUsuarios(usuarios: Usuario[], tab: TabUsuarios, filtros: FiltrosUsuarios): Usuario[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return filtrarPorTab(usuarios, tab).filter(
    (usuario) =>
      (!filtros.rol || usuario.rol === filtros.rol) &&
      (!filtros.estatus || usuario.estatus === filtros.estatus) &&
      (!filtros.modulo || rolesUsuario[usuario.rol].modulos.includes(filtros.modulo)) &&
      normalizar(
        `${obtenerFolioUsuario(usuario)} ${obtenerNombreCompleto(usuario)} ${usuario.correo} ${usuario.rol}`,
      ).includes(busqueda),
  );
}

export function calcularKpisUsuarios(usuarios: Usuario[]): KpisUsuarios {
  return {
    total: usuarios.length,
    activos: usuarios.filter((usuario) => usuario.estatus === "activo").length,
    administradores: filtrarPorTab(usuarios, "administradores").length,
    tecnicos: filtrarPorTab(usuarios, "tecnicos").length,
  };
}

export const columnasCsvUsuarios: ColumnaCsv<Usuario>[] = [
  { encabezado: "Usuario", valor: obtenerFolioUsuario },
  { encabezado: "Nombre", valor: obtenerNombreCompleto },
  { encabezado: "Correo", valor: (usuario) => usuario.correo },
  { encabezado: "Teléfono", valor: (usuario) => usuario.telefono },
  { encabezado: "Rol", valor: (usuario) => rolesUsuario[usuario.rol].etiqueta },
  { encabezado: "Módulos", valor: (usuario) => rolesUsuario[usuario.rol].modulos.length },
  { encabezado: "Estatus", valor: (usuario) => etiquetasEstatus[usuario.estatus] },
  { encabezado: "Último acceso", valor: (usuario) => formatearFechaHora(usuario.ultimoAcceso) },
];
