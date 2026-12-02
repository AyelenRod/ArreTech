"use client";

import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { crearCliente } from "../services/clientes.actions";
import type { Cliente } from "../types";
import { leerCamposCliente, validarCliente } from "../utils";
import { CamposCliente } from "./CamposCliente";

interface NuevoClienteDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onCreado: (cliente: Cliente) => void;
}

export function NuevoClienteDrawer({ abierto, onCerrar, onCreado }: NuevoClienteDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const resultado = await crearCliente(leerCamposCliente(datos));
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onCreado(resultado.datos);
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Nuevo cliente"
      descripcion="Captura al menos un medio de contacto: teléfono o correo."
      textoEnviar="Registrar cliente"
      validar={validarCliente}
      onEnviar={enviar}
    >
      <CamposCliente />
    </FormOverlay>
  );
}
