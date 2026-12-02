import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFechaHora } from "@/lib/format";
import type { Movimiento } from "../types";
import { cantidadConSigno, etiquetasTipo, formatearUnidades } from "../utils";

export const columnasMovimientos: ColumnaTabla<Movimiento>[] = [
  {
    clave: "movimiento",
    encabezado: "Movimiento",
    className: "min-w-60",
    celda: (movimiento) => (
      <div className="flex items-start gap-2">
        <span
          className={cn(
            "mt-1.5 size-2 shrink-0 rounded-full",
            clasesTonoPunto[movimiento.tipo === "entrada" ? "exito" : "peligro"],
          )}
          aria-hidden
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{movimiento.productoNombre}</span>
          <span className="text-xs text-default-500">{movimiento.referencia ?? "Sin referencia"}</span>
        </div>
      </div>
    ),
  },
  {
    clave: "tipo",
    encabezado: "Tipo",
    sinSalto: true,
    celda: ({ tipo }) => (
      <StatusBadge etiqueta={etiquetasTipo[tipo]} tono={tipo === "entrada" ? "exito" : "peligro"} />
    ),
  },
  {
    clave: "cantidad",
    encabezado: "Cantidad",
    sinSalto: true,
    celda: (movimiento) => {
      const cantidad = cantidadConSigno(movimiento);
      return (
        <span className={cn("font-semibold tabular-nums", cantidad > 0 ? "text-success-600" : "text-danger")}>
          {cantidad > 0 ? "+" : "-"}
          {formatearUnidades(Math.abs(cantidad))}
        </span>
      );
    },
  },
  {
    clave: "fecha",
    encabezado: "Fecha y registró",
    sinSalto: true,
    celda: ({ fechaCreacion, usuarioNombre }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium text-default-900">{formatearFechaHora(fechaCreacion)}</span>
        <span className="text-xs text-default-500">{usuarioNombre}</span>
      </div>
    ),
  },
];
