"use client";

import { Package, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { DataTable, type ColumnaTabla } from "@/components/ui/DataTable";
import type { Producto } from "@/features/inventario/types";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { cn } from "@/lib/cn";
import { formatearMoneda, formatearNumero } from "@/lib/format";
import { quitarPieza } from "../../services/tickets.actions";
import type { PiezaTicket, Ticket } from "../../types";
import { calcularImportePieza, calcularImportePiezas } from "../../utils";
import { AgregarPiezaModal } from "./AgregarPiezaModal";
import { ejecutarAccion } from "./ejecutarAccion";
import { Tarjeta } from "./Tarjeta";

interface PiezasTicketProps {
  ticket: Ticket;
  productos: ResultadoConsulta<Producto[]> | null;
  onActualizar: (ticket: Ticket) => void;
}

const columnasBase: ColumnaTabla<PiezaTicket>[] = [
  {
    clave: "pieza",
    encabezado: "Pieza",
    className: "min-w-40",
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

function crearColumnaQuitar(onQuitar: (pieza: PiezaTicket) => void): ColumnaTabla<PiezaTicket> {
  return {
    clave: "quitar",
    encabezado: <span className="sr-only">Quitar</span>,
    alineacion: "derecha",
    celda: (pieza) => (
      <ActionButton
        variante="fantasma"
        soloIcono
        icono={<Trash2 />}
        aria-label={`Quitar ${pieza.productoNombre}`}
        onPress={() => onQuitar(pieza)}
        className="text-danger"
      />
    ),
  };
}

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

export function PiezasTicket({ ticket, productos, onActualizar }: PiezasTicketProps) {
  const [agregando, setAgregando] = useState(false);
  const [piezaPorQuitar, setPiezaPorQuitar] = useState<PiezaTicket | null>(null);
  const columnas = productos ? [...columnasBase, crearColumnaQuitar(setPiezaPorQuitar)] : columnasBase;

  const quitar = async () => {
    if (!piezaPorQuitar) return;
    onActualizar(await ejecutarAccion(quitarPieza(ticket.uuid, piezaPorQuitar.uuid)));
  };

  return (
    <Tarjeta titulo="Piezas y costos" icono={<Package />}>
      {productos && (
        <ActionButton variante="secundario" icono={<Plus />} onPress={() => setAgregando(true)} className="self-start">
          Agregar pieza
        </ActionButton>
      )}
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

      {productos && (
        <>
          <AgregarPiezaModal
            ticketUuid={ticket.uuid}
            abierto={agregando}
            productos={productos}
            onCerrar={() => setAgregando(false)}
            onActualizar={onActualizar}
          />
          <ConfirmModal
            abierto={piezaPorQuitar !== null}
            titulo="Quitar pieza"
            descripcion={`${piezaPorQuitar?.productoNombre ?? "La pieza"} regresará al inventario y se recalculará el total.`}
            textoConfirmar="Quitar pieza"
            tono="peligro"
            onConfirmar={quitar}
            onCerrar={() => setPiezaPorQuitar(null)}
          />
        </>
      )}
    </Tarjeta>
  );
}
