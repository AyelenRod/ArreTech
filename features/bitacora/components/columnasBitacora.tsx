import { Info, TriangleAlert } from "lucide-react";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { InsigniaIcono } from "@/components/ui/InsigniaIcono";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { rolesUsuario } from "@/features/usuarios/utils";
import { cn } from "@/lib/cn";
import { formatearFecha } from "@/lib/format";
import type { EventoAuditoria } from "../types";
import { etiquetasAccion, etiquetasSeveridad, formatearHora, modulosAuditoria } from "../utils";

const iconosSeveridad = {
  critico: TriangleAlert,
  informativo: Info,
};

export const columnasBitacora: ColumnaTabla<EventoAuditoria>[] = [
  {
    clave: "evento",
    encabezado: "Evento",
    sinSalto: true,
    celda: (evento) => (
      <div className="flex flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[modulosAuditoria[evento.modulo].tono])}
            aria-hidden
          />
          <span className="font-semibold text-primary-700">{evento.folio}</span>
        </span>
        <span className="pl-4 text-xs text-default-500">{evento.tipo}</span>
      </div>
    ),
  },
  {
    clave: "usuario",
    encabezado: "Usuario",
    className: "min-w-52",
    celda: ({ actor }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{actor.nombre}</span>
        <span className="break-all text-xs text-default-500">{actor.correo}</span>
        <span className="text-xs text-default-500">{rolesUsuario[actor.rol].etiqueta}</span>
      </div>
    ),
  },
  {
    clave: "accion",
    encabezado: "Acción",
    className: "min-w-48",
    celda: (evento) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{etiquetasAccion[evento.accion]}</span>
        <span className="text-default-600">{evento.detalle}</span>
      </div>
    ),
  },
  {
    clave: "modulo",
    encabezado: "Módulo",
    sinSalto: true,
    celda: (evento) => (
      <div className="flex flex-col items-start gap-1.5">
        <span className="text-default-900">{modulosAuditoria[evento.modulo].etiqueta}</span>
        <InsigniaIcono icono={iconosSeveridad[evento.severidad]} etiqueta={etiquetasSeveridad[evento.severidad]} />
      </div>
    ),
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
