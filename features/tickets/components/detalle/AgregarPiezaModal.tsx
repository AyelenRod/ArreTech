"use client";

import { Input, Select, SelectItem } from "@heroui/react";
import { useState } from "react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import type { Producto } from "@/features/inventario/types";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { formatearMoneda } from "@/lib/format";
import { agregarPieza } from "../../services/tickets.actions";
import type { Ticket } from "../../types";
import { validarCantidadPieza } from "../../utils";
import { ejecutarAccion } from "./ejecutarAccion";

interface AgregarPiezaModalProps {
  ticketUuid: string;
  abierto: boolean;
  productos: ResultadoConsulta<Producto[]>;
  onCerrar: () => void;
  onActualizar: (ticket: Ticket) => void;
}

export function AgregarPiezaModal({ ticketUuid, abierto, productos, onCerrar, onActualizar }: AgregarPiezaModalProps) {
  const enviar = async ({ productoUuid, cantidad }: DatosFormulario) => {
    onActualizar(await ejecutarAccion(agregarPieza(ticketUuid, productoUuid, Number(cantidad))));
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Agregar pieza"
      descripcion="La pieza se descuenta del inventario al guardar, con el precio actual del producto."
      textoEnviar="Agregar pieza"
      onEnviar={enviar}
    >
      <CamposPieza productos={productos} />
    </FormOverlay>
  );
}

function CamposPieza({ productos }: { productos: ResultadoConsulta<Producto[]> }) {
  const [productoUuid, setProductoUuid] = useState("");
  const disponibles = productos.estado === "ok" ? productos.datos.filter((producto) => producto.stockActual > 0) : [];
  const seleccionado = disponibles.find((producto) => producto.uuid === productoUuid);

  const describir = () => {
    if (productos.estado !== "ok") return `No se pudo cargar el catálogo: ${productos.mensaje}`;
    if (disponibles.length === 0) return "No hay productos con existencias.";
    return seleccionado
      ? `${formatearMoneda(seleccionado.precio)} · ${seleccionado.stockActual} en existencia`
      : undefined;
  };

  return (
    <>
      <Select
        name="productoUuid"
        label="Producto"
        labelPlacement="outside-top"
        placeholder="Selecciona un producto"
        variant="bordered"
        isRequired
        selectedKeys={seleccionado ? [seleccionado.uuid] : []}
        onSelectionChange={(claves) => setProductoUuid(String(claves.currentKey ?? ""))}
        description={describir()}
        errorMessage="Selecciona el producto."
      >
        {disponibles.map((producto) => (
          <SelectItem key={producto.uuid} textValue={producto.nombre}>
            {producto.nombre}
          </SelectItem>
        ))}
      </Select>
      <Input
        name="cantidad"
        label="Cantidad"
        labelPlacement="outside-top"
        inputMode="numeric"
        variant="bordered"
        defaultValue="1"
        isRequired
        validate={(valor) => validarCantidadPieza(valor, seleccionado?.stockActual)}
      />
    </>
  );
}
