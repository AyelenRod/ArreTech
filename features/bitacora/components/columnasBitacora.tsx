import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFecha } from "@/lib/format";
import type { EventoBitacora } from "../types";
import {
  formatearHora,
  obtenerEtiquetaAccion,
  obtenerEtiquetaEntidad,
  obtenerReferencia,
  obtenerTonoEntidad,
  SIN_DATO,
} from "../utils";

export const columnasBitacora: ColumnaTabla<EventoBitacora>[] = [
  {
    clave: "evento",
    encabezado: "Evento",
    sinSalto: true,
    celda: (evento) => (
      <div className="flex flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[obtenerTonoEntidad(evento.entidad)])}
            aria-hidden
          />
          <span className="font-semibold text-primary-700">{obtenerEtiquetaAccion(evento.accion)}</span>
        </span>
        <span className="pl-4 text-xs text-default-500" title={evento.entidadUuid}>
          Ref. {obtenerReferencia(evento.entidadUuid)}
        </span>
      </div>
    ),
  },
  {
    clave: "usuario",
    encabezado: "Usuario",
    className: "min-w-44",
    celda: (evento) => <span className="font-semibold text-default-900">{evento.usuarioNombre ?? SIN_DATO}</span>,
  },
  {
    clave: "entidad",
    encabezado: "Entidad",
    sinSalto: true,
    celda: ({ entidad }) => (
      <StatusBadge etiqueta={obtenerEtiquetaEntidad(entidad)} tono={obtenerTonoEntidad(entidad)} />
    ),
  },
  {
    clave: "detalle",
    encabezado: "Detalle",
    className: "min-w-64",
    celda: (evento) => <span className="break-words text-default-600">{evento.detalle ?? SIN_DATO}</span>,
  },
  {
    clave: "fecha",
    encabezado: "Fecha y hora",
    sinSalto: true,
    celda: ({ fecha }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium text-default-900">{formatearFecha(fecha)}</span>
        <span className="text-xs text-default-500">{formatearHora(fecha)}</span>
      </div>
    ),
  },
];
