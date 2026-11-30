import type { AccionAuditoria, ActorAuditoria, EventoAuditoria, ModuloAuditoria, SeveridadAuditoria } from "./types";

export const FECHA_CORTE_MOCK = "2026-11-21T18:00:00-06:00";

interface Plantilla {
  tipo: string;
  accion: AccionAuditoria;
  detalle: string;
  modulo: ModuloAuditoria;
  severidad: SeveridadAuditoria;
}

const plantillas = {
  sesion: {
    tipo: "Inicio de sesión",
    accion: "acceso",
    detalle: "Inicio de sesión exitoso",
    modulo: "sesiones",
    severidad: "informativo",
  },
  inventario: {
    tipo: "Movimiento de inventario",
    accion: "creacion",
    detalle: "Registro de movimiento",
    modulo: "inventario",
    severidad: "informativo",
  },
  stockCritico: {
    tipo: "Cambio de stock",
    accion: "actualizacion",
    detalle: "Ajuste de inventario",
    modulo: "inventario",
    severidad: "critico",
  },
  tickets: {
    tipo: "Ticket actualizado",
    accion: "actualizacion",
    detalle: "Cambio de estado del ticket",
    modulo: "tickets",
    severidad: "informativo",
  },
  denegado: {
    tipo: "Acceso denegado",
    accion: "denegado",
    detalle: "Intento sin permisos suficientes",
    modulo: "sesiones",
    severidad: "informativo",
  },
  catalogo: {
    tipo: "Cambio de catálogo",
    accion: "actualizacion",
    detalle: "Edición de producto",
    modulo: "catalogo",
    severidad: "informativo",
  },
  permisos: {
    tipo: "Cambio de permisos",
    accion: "actualizacion",
    detalle: "Modificación de rol de usuario",
    modulo: "permisos",
    severidad: "informativo",
  },
  permisosCriticos: {
    tipo: "Cambio de permisos",
    accion: "actualizacion",
    detalle: "Modificación de rol de usuario",
    modulo: "permisos",
    severidad: "critico",
  },
} satisfies Record<string, Plantilla>;

type ClavePlantilla = keyof typeof plantillas;

const actores: ActorAuditoria[] = [
  { nombre: "Carlos Mendoza", correo: "carlos.mendoza@arretech.mx", rol: "Administrador" },
  { nombre: "María Torres", correo: "maria.torres@arretech.mx", rol: "Ventas/Caja" },
  { nombre: "Ana Ruiz", correo: "ana.ruiz@arretech.mx", rol: "Bodega" },
  { nombre: "Rigoberto Molina", correo: "rigoberto.molina@arretech.mx", rol: "Técnicos" },
  { nombre: "David Suárez", correo: "david.suarez@arretech.mx", rol: "Técnicos" },
  { nombre: "Melissa Castillo", correo: "melissa.castillo@arretech.mx", rol: "Técnicos" },
  { nombre: "Andrea Ramos", correo: "andrea.ramos@arretech.mx", rol: "Ventas/Caja" },
  { nombre: "Patricia Lara", correo: "patricia.lara@arretech.mx", rol: "Bodega" },
];

const eventosDestacados: { plantilla: Plantilla; actor: ActorAuditoria; fecha: string }[] = [
  { plantilla: plantillas.stockCritico, actor: actores[0], fecha: "2026-11-21T14:32:00-06:00" },
  { plantilla: plantillas.sesion, actor: actores[1], fecha: "2026-11-21T09:15:00-06:00" },
  {
    plantilla: { ...plantillas.tickets, tipo: "Ticket creado", accion: "creacion", detalle: "Ticket TCK-2026-0891" },
    actor: actores[2],
    fecha: "2026-11-21T08:48:00-06:00",
  },
];

function intercalar(cantidades: Partial<Record<ClavePlantilla, number>>): ClavePlantilla[] {
  return Object.entries(cantidades)
    .flatMap(([clave, cantidad]) =>
      Array.from({ length: cantidad }, (_, indice) => ({
        clave: clave as ClavePlantilla,
        posicion: (indice + 0.5) / cantidad,
      })),
    )
    .sort((a, b) => a.posicion - b.posicion)
    .map(({ clave }) => clave);
}

function repartirFechas(cantidad: number, desde: string, hasta: string): string[] {
  const inicio = Date.parse(desde);
  const paso = (inicio - Date.parse(hasta)) / cantidad;

  return Array.from({ length: cantidad }, (_, indice) => new Date(inicio - paso * indice).toISOString());
}

const restoDeHoy = intercalar({
  sesion: 41,
  inventario: 21,
  stockCritico: 2,
  tickets: 14,
  denegado: 1,
  permisosCriticos: 2,
  catalogo: 2,
});

const historico = intercalar({
  sesion: 278,
  inventario: 462,
  tickets: 297,
  denegado: 11,
  catalogo: 70,
  permisos: 36,
});

const EVENTOS_2025 = 198;

const fechas = [
  ...repartirFechas(restoDeHoy.length, "2026-11-21T08:40:00-06:00", "2026-11-21T00:05:00-06:00"),
  ...repartirFechas(historico.length - EVENTOS_2025, "2026-11-20T19:00:00-06:00", "2026-01-02T09:00:00-06:00"),
  ...repartirFechas(EVENTOS_2025, "2025-12-31T19:00:00-06:00", "2025-09-01T09:00:00-06:00"),
];

const eventosGenerados = [...restoDeHoy, ...historico].map((clave, indice) => ({
  plantilla: plantillas[clave],
  actor: actores[(indice * 7) % actores.length],
  fecha: fechas[indice],
}));

const eventos = [...eventosDestacados, ...eventosGenerados];

export const eventosMock: EventoAuditoria[] = eventos.map(({ plantilla, actor, fecha }, indice) => {
  const esDe2025 = indice >= eventos.length - EVENTOS_2025;
  const consecutivo = esDe2025 ? eventos.length - indice : eventos.length - EVENTOS_2025 - indice;

  return {
    ...plantilla,
    folio: `AUD-${esDe2025 ? 2025 : 2026}-${String(consecutivo).padStart(4, "0")}`,
    actor,
    fecha,
  };
});
