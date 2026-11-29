import type { RolSistema } from "@/lib/mock-session";
import type { EstatusUsuario, Usuario } from "./types";

export const FECHA_CORTE_MOCK = "2026-11-21T18:00:00-06:00";

type FilaUsuario = [
  nombre: string,
  apellido: string,
  telefono: string,
  rol: RolSistema,
  estatus: EstatusUsuario,
  anioAlta: number,
  ultimoAcceso: string,
];

const filas: FilaUsuario[] = [
  ["Carlos", "Mendoza", "+52 961 111 2233", "Administrador", "activo", 2024, "2026-11-21T16:00"],
  ["María", "Torres", "+52 961 222 3344", "Ventas / Caja", "activo", 2023, "2026-11-21T13:00"],
  ["Ana", "Ruiz", "+52 961 333 4455", "Bodega", "inactivo", 2025, "2026-11-02T10:30"],
  ["Rigoberto", "Molina", "+52 961 444 5566", "Técnico", "activo", 2023, "2026-11-21T17:20"],
  ["David", "Suárez", "+52 961 555 6677", "Técnico", "activo", 2024, "2026-11-21T15:45"],
  ["Melissa", "Castillo", "+52 961 666 7788", "Técnico", "activo", 2024, "2026-11-21T12:10"],
  ["Andrea", "Ramos", "+52 961 777 8899", "Ventas / Caja", "activo", 2025, "2026-11-21T11:05"],
  ["Patricia", "Lara", "+52 961 888 9900", "Bodega", "activo", 2024, "2026-11-21T09:40"],
  ["Jorge", "Salinas", "+52 961 100 2001", "Técnico", "activo", 2025, "2026-11-20T18:30"],
  ["Lucía", "Herrera", "+52 961 100 2002", "Administrador", "activo", 2023, "2026-11-20T17:15"],
  ["Héctor", "Navarro", "+52 961 100 2003", "Técnico", "activo", 2025, "2026-11-20T14:00"],
  ["Daniela", "Ortiz", "+52 961 100 2004", "Ventas / Caja", "activo", 2026, "2026-11-19T19:20"],
  ["Iván", "Castro", "+52 961 100 2005", "Técnico", "activo", 2026, "2026-11-19T16:50"],
  ["Sofía", "Aguilar", "+52 961 100 2006", "Administrador", "activo", 2025, "2026-11-18T13:25"],
  ["Emilio", "Duarte", "+52 961 100 2007", "Técnico", "activo", 2026, "2026-11-18T10:10"],
  ["Karla", "Ibáñez", "+52 961 100 2008", "Ventas / Caja", "activo", 2026, "2026-11-17T15:35"],
  ["Raúl", "Jiménez", "+52 961 100 2009", "Técnico", "inactivo", 2023, "2026-09-30T12:00"],
  ["Paola", "Méndez", "+52 961 100 2010", "Ventas / Caja", "activo", 2026, "2026-11-16T11:45"],
];

function crearCorreo(nombre: string, apellido: string): string {
  const usuario = `${nombre}.${apellido}`.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  return `${usuario}@arretech.mx`;
}

export const usuariosMock: Usuario[] = filas.map(
  ([nombre, apellido, telefono, rol, estatus, anioAlta, ultimoAcceso], indice) => ({
    id: indice + 1,
    uuid: `3d9a7c15-4e2b-4a6f-9b81-${String(indice + 1).padStart(12, "0")}`,
    nombre,
    apellido,
    correo: crearCorreo(nombre, apellido),
    telefono,
    rol,
    estatus,
    fechaAlta: `${anioAlta}-01-15T12:00:00-06:00`,
    ultimoAcceso: `${ultimoAcceso}:00-06:00`,
  }),
);
