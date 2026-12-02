import type { RolSistema } from "./tipos";

export type Permiso =
  | "usuarios.gestionar"
  | "productos.ver"
  | "productos.gestionar"
  | "movimientos.gestionar"
  | "clientes.ver"
  | "clientes.gestionar"
  | "tickets.ver"
  | "tickets.crear"
  | "tickets.editar"
  | "tickets.piezas"
  | "ventas.gestionar"
  | "historial.ver"
  | "bitacora.ver";

const soloAdministrador: RolSistema[] = ["Administrador"];
const mostrador: RolSistema[] = ["Administrador", "Ventas/Caja"];
const atencionTickets: RolSistema[] = ["Administrador", "Ventas/Caja", "Técnicos"];

const rolesPorPermiso: Record<Permiso, RolSistema[] | "todos"> = {
  "usuarios.gestionar": soloAdministrador,
  "productos.ver": "todos",
  "productos.gestionar": soloAdministrador,
  "movimientos.gestionar": ["Administrador", "Bodega"],
  "clientes.ver": atencionTickets,
  "clientes.gestionar": mostrador,
  "tickets.ver": atencionTickets,
  "tickets.crear": mostrador,
  "tickets.editar": atencionTickets,
  "tickets.piezas": ["Administrador", "Técnicos"],
  "ventas.gestionar": mostrador,
  "historial.ver": mostrador,
  "bitacora.ver": soloAdministrador,
};

export function tienePermiso(rol: string | undefined, permiso: Permiso): boolean {
  const roles = rolesPorPermiso[permiso];
  return roles === "todos" || roles.some((permitido) => permitido === rol);
}
