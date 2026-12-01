import { CalendarClock, Laptop } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatearFechaHora } from "@/lib/format";
import type { Ticket } from "../../types";
import { estadosTicket, obtenerReferencia } from "../../utils";
import { PiezasTicket } from "./PiezasTicket";
import { Dato, Tarjeta } from "./Tarjeta";

export function TicketDetalleView({ ticket }: { ticket: Ticket }) {
  const titulo = `Ticket Ref. ${obtenerReferencia(ticket)}`;

  return (
    <>
      <div className="flex flex-col items-start gap-3">
        <div className="w-full">
          <PageHeader
            migas={[
              { etiqueta: "Operación" },
              { etiqueta: "Tickets de servicio", href: "/tickets" },
              { etiqueta: `Ref. ${obtenerReferencia(ticket)}` },
            ]}
            titulo={titulo}
            descripcion={`Equipo de ${ticket.clienteNombre}`}
          />
        </div>
        <StatusBadge {...estadosTicket[ticket.estado]} />
      </div>

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <Tarjeta titulo="Equipo y falla" icono={<Laptop />}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Dato etiqueta="Tipo de equipo">{ticket.tipoEquipo}</Dato>
              <Dato etiqueta="Equipo / modelo">{ticket.equipoModelo}</Dato>
              <Dato etiqueta="Número de serie">{ticket.numeroSerie ?? "Sin número de serie"}</Dato>
              <Dato etiqueta="Especificaciones">{ticket.especificaciones ?? "Sin especificaciones"}</Dato>
            </div>
            <Dato etiqueta="Falla reportada">{ticket.descripcionProblema}</Dato>
            <Dato etiqueta="Evidencias">{ticket.evidencias ?? "Sin notas de evidencia"}</Dato>
          </Tarjeta>
          <PiezasTicket ticket={ticket} />
        </div>

        <Tarjeta titulo="Seguimiento" icono={<CalendarClock />}>
          <Dato etiqueta="Cliente">{ticket.clienteNombre}</Dato>
          <Dato etiqueta="Responsable">{ticket.usuarioNombre}</Dato>
          <Dato etiqueta="Fecha de ingreso">{formatearFechaHora(ticket.fechaCreacion)}</Dato>
          <Dato etiqueta="Fecha compromiso">
            {ticket.fechaEntrega ? formatearFechaHora(ticket.fechaEntrega) : "Sin fecha acordada"}
          </Dato>
        </Tarjeta>
      </div>
    </>
  );
}
