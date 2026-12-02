"use client";

import { Input, Textarea } from "@heroui/react";
import { Info } from "lucide-react";
import type { DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import type { NuevoProducto, Producto } from "../types";
import { formatearUnidades, leerPrecio, opcionesCategoria, validarEnteroNoNegativo, validarPrecio } from "../utils";
import { mensajeError } from "./mensajesFormulario";

/** Sin `producto` es el alta (stock inicial editable); con él, la edición (stock actual de solo lectura). */
export function CamposProducto({ producto }: { producto?: Producto }) {
  return (
    <>
      <Input
        name="nombre"
        label="Nombre"
        labelPlacement="outside-top"
        placeholder="Ej. SSD Kingston A400 480 GB"
        variant="bordered"
        maxLength={150}
        isRequired
        defaultValue={producto?.nombre}
        errorMessage={mensajeError("Escribe el nombre del producto.")}
      />
      <FormSelect
        name="categoria"
        etiqueta="Categoría"
        opciones={opcionesCategoria(producto?.categoria)}
        valorInicial={producto?.categoria ?? undefined}
        descripcion="Opcional."
      />
      <Textarea
        name="descripcion"
        label="Descripción"
        labelPlacement="outside"
        placeholder="Especificaciones y garantía. Ej. SATA III, 2.5 in · Garantía 3 años"
        variant="bordered"
        minRows={2}
        defaultValue={producto?.descripcion ?? undefined}
      />
      <Input
        name="precio"
        label="Precio de venta (MXN)"
        labelPlacement="outside-top"
        placeholder="0.00"
        inputMode="decimal"
        variant="bordered"
        isRequired
        defaultValue={producto?.precio.toFixed(2)}
        startContent={<span className="text-sm text-default-400">$</span>}
        validate={validarPrecio}
        errorMessage={mensajeError("Escribe el precio.")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {producto ? (
          <div className="flex flex-col gap-1.5">
            <span className="text-small text-foreground">Stock actual</span>
            <span className="flex min-h-10 items-center rounded-medium bg-default-100 px-3 text-sm font-semibold tabular-nums text-default-700">
              {formatearUnidades(producto.stockActual)}
            </span>
            <span className="flex gap-1 text-tiny text-default-400">
              <Info className="mt-px size-3 shrink-0" aria-hidden />
              Solo cambia con movimientos, ventas o piezas de tickets.
            </span>
          </div>
        ) : (
          <Input
            name="stockActual"
            label="Stock inicial"
            labelPlacement="outside-top"
            inputMode="numeric"
            variant="bordered"
            defaultValue="0"
            validate={(valor) => validarEnteroNoNegativo(valor, "stock inicial")}
          />
        )}
        <Input
          name="stockMinimo"
          label="Stock mínimo"
          labelPlacement="outside-top"
          inputMode="numeric"
          variant="bordered"
          defaultValue={String(producto?.stockMinimo ?? 0)}
          description="Por debajo de este valor se marca en stock bajo."
          validate={(valor) => validarEnteroNoNegativo(valor, "stock mínimo")}
        />
      </div>
    </>
  );
}

export function leerCamposProducto(datos: DatosFormulario): Omit<NuevoProducto, "stockActual"> {
  return {
    nombre: datos.nombre,
    descripcion: datos.descripcion || null,
    categoria: datos.categoria || null,
    precio: leerPrecio(datos.precio),
    stockMinimo: Number(datos.stockMinimo || 0),
  };
}
