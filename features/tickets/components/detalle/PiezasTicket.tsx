import { Package } from "lucide-react";
import { DataTable, type ColumnaTabla } from "@/components/ui/DataTable";
import { cn } from "@/lib/cn";
import { formatearMoneda, formatearNumero } from "@/lib/format";
import type { PiezaTicket, Ticket } from "../../types";
import { calcularImportePieza, calcularImportePiezas } from "../../utils";
import { Tarjeta } from "./Tarjeta";

const columnas: ColumnaTabla<PiezaTicket>[] = [
  {
    clave: "pieza",
    encabezado: "Pieza",
    className: "min-w-48",
    celda: (pieza) => <span className="font-semibold text-default-900">{pieza.productoNombre}</span>,
  },
  {
    clave: "cantidad",
    encabezado: "Cant.",
    alineacion: "centro",
    celda: (pieza) => formatearNumero(pieza.cantidad),
  },
  {
    clave: "precio",
    encabezado: "Precio unitario",
    alineacion: "derecha",
    sinSalto: true,
    celda: (pieza) => formatearMoneda(pieza.precioUnitario),
  },
  {
    clave: "importe",
    encabezado: "Importe",
    alineacion: "derecha",
    sinSalto: true,
    celda: (pieza) => formatearMoneda(calcularImportePieza(pieza)),
  },
];

function FilaImporte({ etiqueta, valor, total = false }: { etiqueta: string; valor: string; total?: boolean }) {
  return (
    <div className={cn("flex justify-between gap-4", total && "border-t border-default-200 pt-2")}>
      <dt className={total ? "font-semibold text-default-900" : "text-default-600"}>{etiqueta}</dt>
      <dd className={cn("tabular-nums", total ? "text-lg font-bold text-primary" : "font-semibold text-default-900")}>
        {valor}
      </dd>
    </div>
  );
}

export function PiezasTicket({ ticket }: { ticket: Ticket }) {
  return (
    <Tarjeta titulo="Piezas y costos" icono={<Package />}>
      <div className="-mx-4 border-y border-default-200 sm:-mx-5">
        <DataTable
          columnas={columnas}
          filas={ticket.piezas}
          obtenerClave={(pieza) => pieza.uuid}
          etiquetaAccesible="Piezas del ticket"
          mensajeVacio="Aún no se han agregado piezas."
        />
      </div>
      <dl className="ml-auto flex w-full max-w-sm flex-col gap-2 text-sm">
        <FilaImporte etiqueta="Piezas" valor={formatearMoneda(calcularImportePiezas(ticket.piezas))} />
        <FilaImporte etiqueta="Mano de obra" valor={formatearMoneda(ticket.costoManoObra)} />
        <FilaImporte
          etiqueta="Total"
          valor={ticket.costoTotal === null ? "Sin costo registrado" : formatearMoneda(ticket.costoTotal)}
          total
        />
      </dl>
    </Tarjeta>
  );
}
