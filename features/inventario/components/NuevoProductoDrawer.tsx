"use client";

import { Input, Textarea } from "@heroui/react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import { crearProducto } from "../services/productos.actions";
import type { Producto } from "../types";
import { CATEGORIAS, leerPrecio, validarEnteroNoNegativo, validarPrecio } from "../utils";
import { mensajeError } from "./mensajesFormulario";

interface NuevoProductoDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onCreado: (producto: Producto) => void;
}

const opcionesCategoria = CATEGORIAS.map((categoria) => ({ valor: categoria, etiqueta: categoria }));

export function NuevoProductoDrawer({ abierto, onCerrar, onCreado }: NuevoProductoDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const resultado = await crearProducto({
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
      categoria: datos.categoria || null,
      precio: leerPrecio(datos.precio),
      stockActual: Number(datos.stockActual || 0),
      stockMinimo: Number(datos.stockMinimo || 0),
    });
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onCreado(resultado.datos);
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Nuevo producto"
      descripcion="Alta de refacciones, equipos, consumibles o accesorios en el catálogo."
      textoEnviar="Registrar producto"
      onEnviar={enviar}
    >
      <Input
        name="nombre"
        label="Nombre"
        labelPlacement="outside-top"
        placeholder="Ej. SSD Kingston A400 480 GB"
        variant="bordered"
        maxLength={150}
        isRequired
        errorMessage={mensajeError("Escribe el nombre del producto.")}
      />
      <FormSelect name="categoria" etiqueta="Categoría" opciones={opcionesCategoria} descripcion="Opcional." />
      <Textarea
        name="descripcion"
        label="Descripción"
        labelPlacement="outside"
        placeholder="Especificaciones y garantía. Ej. SATA III, 2.5 in · Garantía 3 años"
        variant="bordered"
        minRows={2}
      />
      <Input
        name="precio"
        label="Precio de venta (MXN)"
        labelPlacement="outside-top"
        placeholder="0.00"
        inputMode="decimal"
        variant="bordered"
        isRequired
        startContent={<span className="text-sm text-default-400">$</span>}
        validate={validarPrecio}
        errorMessage={mensajeError("Escribe el precio.")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          name="stockActual"
          label="Stock inicial"
          labelPlacement="outside-top"
          inputMode="numeric"
          variant="bordered"
          defaultValue="0"
          validate={(valor) => validarEnteroNoNegativo(valor, "stock inicial")}
        />
        <Input
          name="stockMinimo"
          label="Stock mínimo"
          labelPlacement="outside-top"
          inputMode="numeric"
          variant="bordered"
          defaultValue="0"
          description="Con este valor o menos se marca en stock bajo."
          validate={(valor) => validarEnteroNoNegativo(valor, "stock mínimo")}
        />
      </div>
    </FormOverlay>
  );
}
