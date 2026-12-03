import Link from "next/link";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Ticket } from "@/features/tickets/types";
import { estadosTicket, obtenerReferencia, rutaTicket } from "@/features/tickets/utils";
import { formatearFechaHora } from "@/lib/format";

export const columnasTicketsActivos: ColumnaTabla<Ticket>[] = [
  {
    clave: "ticket",
    encabezado: "Ticket",
    sinSalto: true,
    celda: (ticket) => (
      <div className="flex flex-col gap-0.5">
        <Link href={rutaTicket(ticket)} className="font-semibold text-primary-700 hover:underline">
          Ref. {obtenerReferencia(ticket)}
        </Link>
        <span className="text-xs text-default-500">{formatearFechaHora(ticket.fechaCreacion)}</span>
      </div>
    ),
  },
  {
    clave: "cliente",
    encabezado: "Cliente",
    className: "min-w-32",
    celda: (ticket) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{ticket.clienteNombre}</span>
        <span className="text-xs text-default-500">{ticket.tecnicoNombre ?? ticket.usuarioAperturaNombre}</span>
      </div>
    ),
  },
  {
    clave: "equipo",
    encabezado: "Equipo / falla",
    className: "min-w-40",
    celda: (ticket) => (
      <div className="flex flex-col gap-0.5">
        <span className="text-default-800">{ticket.equipoModelo}</span>
        <span className="line-clamp-2 text-xs text-default-500">{ticket.descripcionProblema}</span>
      </div>
    ),
  },
  {
    clave: "estado",
    encabezado: "Estado",
    alineacion: "centro",
    sinSalto: true,
    celda: (ticket) => <StatusBadge {...estadosTicket[ticket.estado]} />,
  },
];
