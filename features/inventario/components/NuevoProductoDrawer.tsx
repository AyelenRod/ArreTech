"use client";

import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { crearProducto } from "../services/productos.actions";
import type { Producto } from "../types";
import { CamposProducto, leerCamposProducto } from "./CamposProducto";
import { mensajeErrorProducto } from "./mensajesFormulario";

interface NuevoProductoDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onCreado: (producto: Producto) => void;
}

export function NuevoProductoDrawer({ abierto, onCerrar, onCreado }: NuevoProductoDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const campos = leerCamposProducto(datos);
    const resultado = await crearProducto({ ...campos, stockActual: Number(datos.stockActual || 0) });
    if (!resultado.ok) throw new Error(mensajeErrorProducto(resultado, campos.nombre));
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
      <CamposProducto />
    </FormOverlay>
  );
}
