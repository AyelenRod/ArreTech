import type { ActualizacionTicket, EstadoTicket, NuevoTicket, PiezaTicket, Ticket } from "../types";

interface PiezaApi {
  uuid: string;
  producto_uuid: string;
  producto_nombre: string;
  cantidad: number;
  precio_unitario: number | string;
}

export interface TicketApi {
  uuid: string;
  fecha_creacion: string;
  cliente_uuid: string;
  cliente_nombre: string;
  tipo_equipo: string;
  equipo_modelo: string;
  numero_serie: string | null;
  especificaciones: string | null;
  usuario_apertura_uuid: string;
  usuario_apertura_nombre: string;
  tecnico_uuid: string | null;
  tecnico_nombre: string | null;
  descripcion_problema: string;
  estado: EstadoTicket;
  fecha_entrega: string | null;
  costo_mano_obra: number | string;
  costo_total: number | string | null;
  evidencias: string | null;
  detalle: PiezaApi[];
}

function aPieza(pieza: PiezaApi): PiezaTicket {
  return {
    uuid: pieza.uuid,
    productoUuid: pieza.producto_uuid,
    productoNombre: pieza.producto_nombre,
    cantidad: pieza.cantidad,
    precioUnitario: Number(pieza.precio_unitario),
  };
}

export function aTicket(ticket: TicketApi): Ticket {
  return {
    uuid: ticket.uuid,
    fechaCreacion: ticket.fecha_creacion,
    clienteUuid: ticket.cliente_uuid,
    clienteNombre: ticket.cliente_nombre,
    tipoEquipo: ticket.tipo_equipo,
    equipoModelo: ticket.equipo_modelo,
    numeroSerie: ticket.numero_serie,
    especificaciones: ticket.especificaciones,
    usuarioAperturaUuid: ticket.usuario_apertura_uuid,
    usuarioAperturaNombre: ticket.usuario_apertura_nombre,
    tecnicoUuid: ticket.tecnico_uuid ?? null,
    tecnicoNombre: ticket.tecnico_nombre ?? null,
    descripcionProblema: ticket.descripcion_problema,
    estado: ticket.estado,
    fechaEntrega: ticket.fecha_entrega,
    costoManoObra: Number(ticket.costo_mano_obra),
    costoTotal: ticket.costo_total === null ? null : Number(ticket.costo_total),
    evidencias: ticket.evidencias,
    piezas: ticket.detalle.map(aPieza),
  };
}

export function aSolicitudActualizacion(cambios: ActualizacionTicket) {
  return {
    estado: cambios.estado,
    tecnico_uuid: cambios.tecnicoUuid,
    descripcion_problema: cambios.descripcionProblema,
    fecha_entrega: cambios.fechaEntrega,
    costo_mano_obra: cambios.costoManoObra,
    evidencias: cambios.evidencias,
  };
}

export function aSolicitudTicket(ticket: NuevoTicket) {
  return {
    cliente_uuid: ticket.clienteUuid,
    tipo_equipo: ticket.tipoEquipo,
    equipo_modelo: ticket.equipoModelo,
    numero_serie: ticket.numeroSerie,
    especificaciones: ticket.especificaciones,
    descripcion_problema: ticket.descripcionProblema,
    fecha_entrega: ticket.fechaEntrega,
  };
}
