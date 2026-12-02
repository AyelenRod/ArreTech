import { CalendarClock, Laptop } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Producto } from "@/features/inventario/types";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { formatearFechaHora } from "@/lib/format";
import type { Tecnico, Ticket } from "../../types";
import { estadosTicket, obtenerReferencia } from "../../utils";
import { AccionesTicket } from "./AccionesTicket";
import { PiezasTicket } from "./PiezasTicket";
import { Dato, Tarjeta } from "./Tarjeta";

interface TicketDetalleViewProps {
  ticket: Ticket;
  puedeEditar: boolean;
  puedeGestionarPiezas: boolean;
  tecnicos: ResultadoConsulta<Tecnico[]> | null;
  productos: ResultadoConsulta<Producto[]> | null;
}

export function TicketDetalleView({
  ticket,
  puedeEditar,
  puedeGestionarPiezas,
  tecnicos,
  productos,
}: TicketDetalleViewProps) {
  const referencia = `Ref. ${obtenerReferencia(ticket)}`;

  return (
    <>
      <div className="flex flex-col items-start gap-3">
        <div className="w-full">
          <PageHeader
            migas={[
              { etiqueta: "Operación" },
              { etiqueta: "Tickets de servicio", href: "/tickets" },
              { etiqueta: referencia },
            ]}
            titulo={`Ticket ${referencia}`}
            descripcion={`Equipo de ${ticket.clienteNombre}`}
          />
        </div>
        <StatusBadge {...estadosTicket[ticket.estado]} />
      </div>

      {puedeEditar && tecnicos && (
        <AccionesTicket ticket={ticket} tecnicos={tecnicos} puedeGestionarPiezas={puedeGestionarPiezas} />
      )}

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
            <Dato etiqueta="Evidencias">{ticket.evidencias || "Sin notas de evidencia"}</Dato>
          </Tarjeta>
          <PiezasTicket ticket={ticket} productos={productos} />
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
