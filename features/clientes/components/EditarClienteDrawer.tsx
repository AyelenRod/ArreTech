"use client";

import { useState } from "react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { actualizarCliente } from "../services/clientes.actions";
import type { Cliente } from "../types";
import {
  calcularCambiosCliente,
  etiquetasCampoContacto,
  leerCamposCliente,
  obtenerCamposNoVaciados,
  validarCliente,
  type CampoContacto,
} from "../utils";
import { CamposCliente } from "./CamposCliente";

interface EditarClienteDrawerProps {
  /** Se conserva el último cliente al cerrar para que el contenido no desaparezca durante la animación. */
  cliente: Cliente | null;
  abierto: boolean;
  onCerrar: () => void;
  onActualizado: (cliente: Cliente) => void;
}

function avisoNoVaciados(cliente: Cliente, campos: CampoContacto[], huboOtrosCambios: boolean): string {
  const detalle = campos.map((campo) => `${etiquetasCampoContacto[campo]} ("${cliente[campo]}")`).join(" y ");
  const aviso = `El servidor no permite dejar vacío ${detalle} y conservó el valor anterior.`;
  return huboOtrosCambios ? `${aviso} Los demás cambios sí se guardaron.` : aviso;
}

export function EditarClienteDrawer({ cliente, abierto, onCerrar, onActualizado }: EditarClienteDrawerProps) {
  /** Remonta los campos tras guardar para que muestren lo que devolvió el backend aunque el cliente no cambie. */
  const [guardados, setGuardados] = useState(0);

  const enviar = async (datos: DatosFormulario) => {
    if (!cliente) return;
    const cambios = calcularCambiosCliente(cliente, leerCamposCliente(datos));
    if (Object.keys(cambios).length === 0) return;

    const resultado = await actualizarCliente(cliente.uuid, cambios);
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onActualizado(resultado.datos);
    setGuardados((n) => n + 1);

    const noVaciados = obtenerCamposNoVaciados(cambios, resultado.datos);
    if (noVaciados.length > 0) {
      throw new Error(avisoNoVaciados(resultado.datos, noVaciados, Object.keys(cambios).length > noVaciados.length));
    }
  };

  return (
    <FormOverlay
      abierto={abierto && cliente !== null}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Editar cliente"
      descripcion="Debe quedar al menos un medio de contacto: teléfono o correo."
      textoEnviar="Guardar cambios"
      validar={validarCliente}
      onEnviar={enviar}
    >
      {cliente && <CamposCliente key={`${cliente.uuid}-${guardados}`} cliente={cliente} />}
    </FormOverlay>
  );
}
