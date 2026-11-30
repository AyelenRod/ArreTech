"use client";

import { Input } from "@heroui/react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { crearCliente } from "../services/clientes.actions";
import type { Cliente } from "../types";
import { validarNuevoCliente } from "../utils";

interface NuevoClienteDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onCreado: (cliente: Cliente) => void;
}

export function NuevoClienteDrawer({ abierto, onCerrar, onCreado }: NuevoClienteDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const resultado = await crearCliente({
      nombre: datos.nombre,
      telefono: datos.telefono || null,
      correo: datos.correo || null,
    });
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
      validar={validarNuevoCliente}
      onEnviar={enviar}
    >
      <Input
        name="nombre"
        label="Nombre o razón social"
        labelPlacement="outside-top"
        placeholder="Ej. Consultoría Ramos S.A. de C.V."
        variant="bordered"
        maxLength={150}
        isRequired
      />
      <Input
        name="telefono"
        type="tel"
        label="Teléfono"
        labelPlacement="outside-top"
        placeholder="+52 961 123 4567"
        variant="bordered"
        maxLength={20}
      />
      <Input
        name="correo"
        inputMode="email"
        autoComplete="email"
        label="Correo"
        labelPlacement="outside-top"
        placeholder="contacto@empresa.mx"
        variant="bordered"
        maxLength={255}
      />
    </FormOverlay>
  );
}
