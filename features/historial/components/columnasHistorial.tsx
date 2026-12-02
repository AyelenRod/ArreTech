import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { estadosTicket } from "@/features/tickets/utils";
import { cn } from "@/lib/cn";
import { formatearFechaHora, formatearMoneda } from "@/lib/format";
import type { Operacion } from "../types";
import { CLIENTE_MOSTRADOR, obtenerReferenciaOperacion, rutaOperacion, tiposOperacion } from "../utils";

export const columnasHistorial: ColumnaTabla<Operacion>[] = [
  {
    clave: "operacion",
    encabezado: "Operación",
    sinSalto: true,
    celda: (operacion) => {
      const tipo = tiposOperacion[operacion.tipo];
      return (
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2">
            <span className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[tipo.tono])} aria-hidden />
            <span className="font-semibold text-default-900">{tipo.etiqueta}</span>
            <span className="text-xs text-default-500">{obtenerReferenciaOperacion(operacion)}</span>
          </span>
          <span className="pl-4 text-xs text-default-500">{formatearFechaHora(operacion.fecha)}</span>
        </div>
      );
    },
  },
  {
    clave: "cliente",
    encabezado: "Cliente",
    className: "min-w-40",
    celda: ({ clienteNombre }) =>
      clienteNombre ? (
        <span className="font-semibold text-default-900">{clienteNombre}</span>
      ) : (
        <span className="text-default-500">{CLIENTE_MOSTRADOR}</span>
      ),
  },
  {
    clave: "responsable",
    encabezado: "Responsable",
    sinSalto: true,
    celda: ({ usuarioNombre }) => <span className="text-default-700">{usuarioNombre}</span>,
  },
  {
    clave: "estado",
    encabezado: "Estado",
    sinSalto: true,
    celda: ({ estado }) =>
      estado ? <StatusBadge {...estadosTicket[estado]} /> : <span className="text-default-400">No aplica</span>,
  },
  {
    clave: "monto",
    encabezado: "Monto",
    alineacion: "derecha",
    sinSalto: true,
    celda: ({ monto }) =>
      monto === null ? (
        <span className="text-xs text-default-500">Sin costo registrado</span>
      ) : (
        <span className="font-semibold tabular-nums text-default-900">{formatearMoneda(monto)}</span>
      ),
  },
  {
    clave: "detalle",
    encabezado: <span className="sr-only">Ver</span>,
    alineacion: "derecha",
    celda: (operacion) => (
      <Link
        href={rutaOperacion(operacion)}
        aria-label={`Ver ${tiposOperacion[operacion.tipo].etiqueta.toLowerCase()} ${obtenerReferenciaOperacion(operacion)}`}
        className="inline-flex size-8 items-center justify-center rounded-lg text-default-500 hover:bg-default-100 hover:text-primary"
      >
        <ChevronRight className="size-4" aria-hidden />
      </Link>
    ),
  },
];
