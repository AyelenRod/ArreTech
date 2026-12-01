import type { OpcionSelect } from "@/components/ui/FilterBar";
import type { Tono } from "@/components/ui/tonos";
import type { RolSistema } from "@/lib/auth/tipos";
import type { ColumnaCsv } from "@/lib/csv";
import type { DatosFormulario } from "@/components/ui/FormOverlay";
import type { CambiosUsuario, EstadoUsuario, FiltrosUsuarios, KpisUsuarios, Rol, Usuario } from "./types";

export const TAMANO_PAGINA = 10;
export const TAB_TODOS = "";
export const ROL_ADMINISTRADOR: RolSistema = "Administrador";
const ROL_TECNICO: RolSistema = "Técnicos";

const PATRON_CORREO = /^[^\s@]+@(?:[^\s@.]+\.)+[A-Za-z]{2,}$/;

export const FILTROS_INICIALES: FiltrosUsuarios = {
  busqueda: "",
  rol: "",
  estado: "",
};

export const etiquetasEstado: Record<EstadoUsuario, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
};

export const opcionesEstado: OpcionSelect[] = Object.entries(etiquetasEstado).map(([valor, etiqueta]) => ({
  valor,
  etiqueta,
}));

export function obtenerTonoRol(rol: string): Tono {
  return rol === ROL_ADMINISTRADOR ? "peligro" : "neutro";
}

export function obtenerNombreCompleto({ nombre, apellido }: Pick<Usuario, "nombre" | "apellido">): string {
  return `${nombre} ${apellido}`;
}

export function ordenarUsuarios(usuarios: Usuario[]): Usuario[] {
  return [...usuarios].sort((a, b) => (a.numeroEmpleado ?? "").localeCompare(b.numeroEmpleado ?? "", "es-MX"));
}

export function filtrarPorRol(usuarios: Usuario[], rol: string): Usuario[] {
  return rol === TAB_TODOS ? usuarios : usuarios.filter((usuario) => usuario.rol === rol);
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function filtrarUsuarios(usuarios: Usuario[], tab: string, filtros: FiltrosUsuarios): Usuario[] {
  const busqueda = normalizar(filtros.busqueda.trim());

  return filtrarPorRol(usuarios, tab).filter(
    (usuario) =>
      (!filtros.rol || usuario.rol === filtros.rol) &&
      (!filtros.estado || usuario.estado === filtros.estado) &&
      normalizar(
        `${usuario.numeroEmpleado ?? ""} ${obtenerNombreCompleto(usuario)} ${usuario.correo} ${usuario.rol}`,
      ).includes(busqueda),
  );
}

export function calcularKpisUsuarios(usuarios: Usuario[]): KpisUsuarios {
  return {
    total: usuarios.length,
    activos: usuarios.filter((usuario) => usuario.estado === "activo").length,
    administradores: filtrarPorRol(usuarios, ROL_ADMINISTRADOR).length,
    tecnicos: filtrarPorRol(usuarios, ROL_TECNICO).length,
  };
}

export const columnasCsvUsuarios: ColumnaCsv<Usuario>[] = [
  { encabezado: "Número de empleado", valor: (usuario) => usuario.numeroEmpleado },
  { encabezado: "Nombre", valor: obtenerNombreCompleto },
  { encabezado: "Correo", valor: (usuario) => usuario.correo },
  { encabezado: "Teléfono", valor: (usuario) => usuario.telefono },
  { encabezado: "Rol", valor: (usuario) => usuario.rol },
  { encabezado: "Estado", valor: (usuario) => etiquetasEstado[usuario.estado] },
];

export function validarCorreo(correo: string): string | null {
  return correo && !PATRON_CORREO.test(correo) ? "Escribe un correo válido, por ejemplo nombre@arretech.com." : null;
}

export function valorOpcional(valor: string | undefined): string | null {
  return valor ? valor : null;
}

export function buscarUuidRol(roles: Rol[], nombreRol: string): string | null {
  return roles.find((rol) => rol.nombre === nombreRol)?.uuid ?? null;
}

export function calcularCambiosUsuario(
  usuario: Usuario,
  rolUuidActual: string | null,
  datos: DatosFormulario,
): CambiosUsuario {
  const cambios: CambiosUsuario = {};
  const numeroEmpleado = valorOpcional(datos.numeroEmpleado);
  const telefono = valorOpcional(datos.telefono);

  if (datos.rolUuid !== undefined && datos.rolUuid !== rolUuidActual) cambios.rolUuid = datos.rolUuid;
  if (numeroEmpleado !== usuario.numeroEmpleado) cambios.numeroEmpleado = numeroEmpleado;
  if (datos.nombre !== usuario.nombre) cambios.nombre = datos.nombre;
  if (datos.apellido !== usuario.apellido) cambios.apellido = datos.apellido;
  if (telefono !== usuario.telefono) cambios.telefono = telefono;
  if (datos.estado !== undefined && datos.estado !== usuario.estado) cambios.estado = datos.estado as EstadoUsuario;

  return cambios;
}

const etiquetasCamposOpcionales = { numeroEmpleado: "número de empleado", telefono: "teléfono" } as const;

export function obtenerCamposNoVaciados(cambios: CambiosUsuario, actualizado: Usuario): string[] {
  return (Object.keys(etiquetasCamposOpcionales) as (keyof typeof etiquetasCamposOpcionales)[])
    .filter((campo) => cambios[campo] === null && actualizado[campo] !== null)
    .map((campo) => etiquetasCamposOpcionales[campo]);
}
