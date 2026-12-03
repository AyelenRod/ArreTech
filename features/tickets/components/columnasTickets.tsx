import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFechaHora, formatearMoneda } from "@/lib/format";
import type { Ticket } from "../types";
import { esEntregaVencida, estadosTicket, obtenerNombreTecnico, obtenerReferencia, rutaTicket } from "../utils";

export function crearColumnasTickets(fechaCorte: string): ColumnaTabla<Ticket>[] {
  return [
    {
      clave: "ticket",
      encabezado: "Ticket",
      sinSalto: true,
      celda: (ticket) => (
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2">
            <span
              className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[estadosTicket[ticket.estado].tono])}
              aria-hidden
            />
            <Link href={rutaTicket(ticket)} className="font-semibold text-primary-700 hover:underline">
              Ref. {obtenerReferencia(ticket)}
            </Link>
          </span>
          <span className="pl-4 text-xs text-default-500">{formatearFechaHora(ticket.fechaCreacion)}</span>
        </div>
      ),
    },
    {
      clave: "cliente",
      encabezado: "Cliente",
      className: "min-w-32",
      celda: (ticket) => <span className="font-semibold text-default-900">{ticket.clienteNombre}</span>,
    },
    {
      clave: "equipo",
      encabezado: "Equipo / falla",
      className: "min-w-44",
      celda: (ticket) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{ticket.equipoModelo}</span>
          <span className="text-xs text-default-500">
            {ticket.tipoEquipo}
            {ticket.numeroSerie && ` · S/N: ${ticket.numeroSerie}`}
          </span>
          <span className="line-clamp-2 text-xs text-default-600">{ticket.descripcionProblema}</span>
        </div>
      ),
    },
    {
      clave: "estado",
      encabezado: "Estado / técnico",
      sinSalto: true,
      celda: (ticket) => (
        <div className="flex flex-col items-start gap-1.5">
          <StatusBadge {...estadosTicket[ticket.estado]} />
          <span className="text-xs text-default-500">{obtenerNombreTecnico(ticket)}</span>
        </div>
      ),
    },
    {
      clave: "entrega",
      encabezado: "Entrega / total",
      sinSalto: true,
      celda: (ticket) => (
        <div className="flex flex-col items-start gap-1">
          <span className="font-medium text-default-900">
            {ticket.fechaEntrega ? formatearFechaHora(ticket.fechaEntrega) : "Sin fecha"}
          </span>
          {esEntregaVencida(ticket, fechaCorte) && <StatusBadge etiqueta="Vencida" tono="peligro" conPunto={false} />}
          <span className="text-xs tabular-nums text-default-500">
            {ticket.costoTotal === null ? "Sin costo registrado" : formatearMoneda(ticket.costoTotal)}
          </span>
        </div>
      ),
    },
    {
      clave: "detalle",
      encabezado: <span className="sr-only">Detalle</span>,
      alineacion: "derecha",
      celda: (ticket) => (
        <Link
          href={rutaTicket(ticket)}
          aria-label={`Ver detalle del ticket ${obtenerReferencia(ticket)}`}
          className="inline-flex size-8 items-center justify-center rounded-lg text-default-500 hover:bg-default-100 hover:text-primary"
        >
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      ),
    },
  ];
}
