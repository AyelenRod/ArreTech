"use client";

import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { DataTable, type ColumnaTabla } from "@/components/ui/DataTable";
import { formatearFechaHora, formatearMoneda, formatearNumero } from "@/lib/format";
import type { LineaVenta, Venta } from "../types";
import { calcularImporte, obtenerNombreCliente, obtenerReferencia } from "../utils";

interface DetalleVentaModalProps {
  venta: Venta | null;
  onCerrar: () => void;
}

const columnas: ColumnaTabla<LineaVenta>[] = [
  {
    clave: "producto",
    encabezado: "Producto",
    className: "min-w-48",
    celda: (linea) => <span className="font-medium text-default-900">{linea.productoNombre}</span>,
  },
  {
    clave: "cantidad",
    encabezado: "Cant.",
    alineacion: "derecha",
    sinSalto: true,
    celda: (linea) => <span className="tabular-nums">{formatearNumero(linea.cantidad)}</span>,
  },
  {
    clave: "precio",
    encabezado: "Precio unitario",
    alineacion: "derecha",
    sinSalto: true,
    celda: (linea) => <span className="tabular-nums">{formatearMoneda(linea.precioUnitario)}</span>,
  },
  {
    clave: "importe",
    encabezado: "Importe",
    alineacion: "derecha",
    sinSalto: true,
    celda: (linea) => (
      <span className="font-semibold tabular-nums text-default-900">
        {formatearMoneda(calcularImporte(linea.cantidad, linea.precioUnitario))}
      </span>
    ),
  },
];

function Dato({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-default-500">{etiqueta}</dt>
      <dd className="break-words text-sm text-default-900">{children}</dd>
    </div>
  );
}

export function DetalleVentaModal({ venta, onCerrar }: DetalleVentaModalProps) {
  return (
    <Modal
      isOpen={venta !== null}
      onOpenChange={(abrir) => !abrir && onCerrar()}
      size="2xl"
      scrollBehavior="inside"
      placement="center"
    >
      <ModalContent>
        {venta && (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <span className="font-mono">{obtenerReferencia(venta.uuid)}</span>
              <span className="text-sm font-normal text-default-500">Venta directa · solo lectura</span>
            </ModalHeader>
            <ModalBody className="gap-5">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Dato etiqueta="Fecha">{formatearFechaHora(venta.fechaCreacion)}</Dato>
                <Dato etiqueta="Cliente">
                  {venta.clienteNombre ?? <span className="text-default-500">{obtenerNombreCliente(venta)}</span>}
                </Dato>
                <Dato etiqueta="Vendedor">{venta.usuarioNombre}</Dato>
              </dl>
              <div className="overflow-hidden rounded-lg border border-default-200">
                <DataTable
                  columnas={columnas}
                  filas={venta.detalle}
                  obtenerClave={(linea) => linea.uuid}
                  etiquetaAccesible="Productos de la venta"
                  mensajeVacio="La venta no tiene productos."
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-end gap-x-3 gap-y-1">
                <span className="text-sm font-semibold uppercase tracking-wide text-default-500">Total</span>
                <span className="whitespace-nowrap text-2xl font-bold tabular-nums text-default-900">
                  {formatearMoneda(venta.total)}
                </span>
              </div>
            </ModalBody>
          </>
        )}
        <ModalFooter>
          <Button color="primary" onPress={onCerrar} className="font-semibold">
            Cerrar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
