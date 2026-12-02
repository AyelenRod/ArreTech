"use client";

import { Button, Input } from "@heroui/react";
import { ShoppingCart, Trash2 } from "lucide-react";
import { formatearMoneda } from "@/lib/format";
import type { LineaCarritoCalculada } from "../types";
import { describirDisponibles } from "../utils";

interface CarritoVentaProps {
  lineas: LineaCarritoCalculada[];
  totalEstimado: number;
  bloqueado: boolean;
  onCambiarCantidad: (productoUuid: string, cantidad: string) => void;
  onQuitar: (productoUuid: string) => void;
}

export function CarritoVenta({ lineas, totalEstimado, bloqueado, onCambiarCantidad, onQuitar }: CarritoVentaProps) {
  if (lineas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-default-300 p-6 text-center">
        <ShoppingCart className="size-7 text-default-400" aria-hidden />
        <p className="text-sm font-semibold text-default-900">El carrito está vacío</p>
        <p className="text-xs text-default-500">Busca un producto arriba para agregarlo.</p>
      </div>
    );
  }

  return (
    <section aria-label="Carrito" className="flex flex-col rounded-lg border border-default-200">
      <ul className="divide-y divide-default-100">
        {lineas.map((linea) => (
          <li key={linea.productoUuid} className="flex flex-wrap items-start gap-3 p-3">
            <div className="flex min-w-0 flex-1 basis-40 flex-col gap-0.5">
              <span className="break-words text-sm font-semibold text-default-900">{linea.nombre}</span>
              <span className="text-xs text-default-500">
                <span className="whitespace-nowrap">{formatearMoneda(linea.precio)} c/u</span>
                {" · "}
                <span className="whitespace-nowrap">{describirDisponibles(linea.stock)}</span>
              </span>
            </div>
            <Input
              aria-label={`Cantidad de ${linea.nombre}`}
              size="sm"
              variant="bordered"
              inputMode="numeric"
              value={linea.cantidad}
              onValueChange={(valor) => onCambiarCantidad(linea.productoUuid, valor)}
              isInvalid={Boolean(linea.error)}
              errorMessage={linea.error}
              isDisabled={bloqueado}
              className="w-28 shrink-0"
              endContent={<span className="text-xs text-default-400">uds.</span>}
            />
            <div className="flex shrink-0 items-center gap-1">
              <span className="min-w-24 whitespace-nowrap pt-1.5 text-right text-sm font-semibold tabular-nums text-default-900">
                {linea.importe === null ? "—" : formatearMoneda(linea.importe)}
              </span>
              <Button
                isIconOnly
                size="sm"
                variant="light"
                color="danger"
                aria-label={`Quitar ${linea.nombre}`}
                onPress={() => onQuitar(linea.productoUuid)}
                isDisabled={bloqueado}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-default-200 bg-default-50 p-3">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-default-700">Total estimado</span>
          <span className="text-xs text-default-500">El total final lo calcula el sistema al registrar la venta.</span>
        </div>
        <span className="whitespace-nowrap text-xl font-bold tabular-nums text-default-900">
          {formatearMoneda(totalEstimado)}
        </span>
      </div>
    </section>
  );
}
