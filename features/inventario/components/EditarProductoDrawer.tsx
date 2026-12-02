"use client";

import { useState } from "react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { editarProducto } from "../services/productos.actions";
import type { Producto } from "../types";
import { calcularCambiosProducto, etiquetasCampoVaciable, obtenerCamposNoVaciados, type CampoVaciable } from "../utils";
import { CamposProducto, leerCamposProducto } from "./CamposProducto";
import { mensajeErrorProducto } from "./mensajesFormulario";

interface EditarProductoDrawerProps {
  /** Se conserva el último producto al cerrar para que el contenido no desaparezca durante la animación. */
  producto: Producto | null;
  abierto: boolean;
  onCerrar: () => void;
  onEditado: (producto: Producto) => void;
}

function avisoNoVaciados(producto: Producto, campos: CampoVaciable[], huboOtrosCambios: boolean): string {
  const detalle = campos.map((campo) => `${etiquetasCampoVaciable[campo]} ("${producto[campo]}")`).join(" y ");
  const aviso = `El servidor no permite dejar vacía ${detalle} y conservó el valor anterior.`;
  return huboOtrosCambios ? `${aviso} Los demás cambios sí se guardaron.` : aviso;
}

export function EditarProductoDrawer({ producto, abierto, onCerrar, onEditado }: EditarProductoDrawerProps) {
  /** Remonta los campos tras guardar para que muestren lo que devolvió el backend aunque el producto no cambie. */
  const [guardados, setGuardados] = useState(0);

  const enviar = async (datos: DatosFormulario) => {
    if (!producto) return;
    const cambios = calcularCambiosProducto(producto, leerCamposProducto(datos));
    if (Object.keys(cambios).length === 0) return;
    const resultado = await editarProducto(producto.uuid, cambios);
    if (!resultado.ok) throw new Error(mensajeErrorProducto(resultado, cambios.nombre ?? producto.nombre));
    onEditado(resultado.datos);
    setGuardados((n) => n + 1);
    const noVaciados = obtenerCamposNoVaciados(cambios, resultado.datos);
    if (noVaciados.length > 0) {
      throw new Error(avisoNoVaciados(resultado.datos, noVaciados, Object.keys(cambios).length > noVaciados.length));
    }
  };

  return (
    <FormOverlay
      abierto={abierto && producto !== null}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Editar producto"
      descripcion={producto?.nombre}
      textoEnviar="Guardar cambios"
      onEnviar={enviar}
    >
      {producto && <CamposProducto key={`${producto.uuid}-${guardados}`} producto={producto} />}
    </FormOverlay>
  );
}
