import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  History,
  LayoutDashboard,
  Package,
  ReceiptText,
  ScrollText,
  Ticket,
  UserCog,
  Users,
} from "lucide-react";
import { tienePermiso, type Permiso } from "@/lib/auth/permisos";

export interface ItemNavegacion {
  etiqueta: string;
  href: string;
  icono: LucideIcon;
  permiso?: Permiso;
}

export interface SeccionNavegacion {
  titulo: string;
  items: ItemNavegacion[];
}

export const navegacion: SeccionNavegacion[] = [
  {
    titulo: "Operación",
    items: [
      { etiqueta: "Panel de Control", href: "/panel", icono: LayoutDashboard },
      { etiqueta: "Tickets de servicio", href: "/tickets", icono: Ticket, permiso: "tickets.ver" },
      { etiqueta: "Ventas directas", href: "/ventas", icono: ReceiptText, permiso: "ventas.gestionar" },
      { etiqueta: "Catálogo y Refacciones", href: "/catalogo", icono: Package, permiso: "productos.ver" },
      { etiqueta: "Movimientos", href: "/movimientos", icono: ArrowLeftRight, permiso: "movimientos.gestionar" },
      { etiqueta: "Clientes", href: "/clientes", icono: Users, permiso: "clientes.ver" },
    ],
  },
  {
    titulo: "Supervisión",
    items: [
      { etiqueta: "Historial de operaciones", href: "/historial", icono: ScrollText, permiso: "historial.ver" },
    ],
  },
  {
    titulo: "Administración",
    items: [
      { etiqueta: "Usuarios y Roles", href: "/usuarios", icono: UserCog, permiso: "usuarios.gestionar" },
      { etiqueta: "Bitácora de auditoría", href: "/bitacora", icono: History, permiso: "bitacora.ver" },
    ],
  },
];

export const rutaInicial = "/panel";

export function esRutaActiva(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function puedeVer({ permiso }: ItemNavegacion, rol: string | undefined): boolean {
  return !permiso || tienePermiso(rol, permiso);
}

export function obtenerNavegacion(rol: string): SeccionNavegacion[] {
  return navegacion
    .map((seccion) => ({ ...seccion, items: seccion.items.filter((item) => puedeVer(item, rol)) }))
    .filter((seccion) => seccion.items.length > 0);
}

export function esRutaPermitida(pathname: string, rol: string | undefined): boolean {
  const destino = navegacion.flatMap((seccion) => seccion.items).find((item) => esRutaActiva(pathname, item.href));
  return !destino || puedeVer(destino, rol);
}
