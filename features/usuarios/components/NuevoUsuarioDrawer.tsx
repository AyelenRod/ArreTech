"use client";

import { Input } from "@heroui/react";
import type { OpcionSelect } from "@/components/ui/FilterBar";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import { crearUsuario } from "../services/usuarios.actions";
import type { Usuario } from "../types";
import { validarCorreo, valorOpcional } from "../utils";
import { CampoContrasenaNueva } from "./CampoContrasenaNueva";
import { CamposPersona } from "./CamposPersona";
import { mensajeError } from "./mensajesFormulario";

interface NuevoUsuarioDrawerProps {
  abierto: boolean;
  opcionesRol: OpcionSelect[];
  onCerrar: () => void;
  onCreado: (usuario: Usuario) => void;
}

export function NuevoUsuarioDrawer({ abierto, opcionesRol, onCerrar, onCreado }: NuevoUsuarioDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const resultado = await crearUsuario({
      rolUuid: datos.rolUuid,
      numeroEmpleado: valorOpcional(datos.numeroEmpleado),
      nombre: datos.nombre,
      apellido: datos.apellido,
      correo: datos.correo,
      contrasena: datos.contrasena,
      telefono: valorOpcional(datos.telefono),
    });
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onCreado(resultado.datos);
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Nuevo usuario"
      descripcion="Crea una cuenta de acceso y asígnale un rol."
      textoEnviar="Registrar usuario"
      onEnviar={enviar}
    >
      <FormSelect name="rolUuid" etiqueta="Rol" opciones={opcionesRol} placeholder="Selecciona un rol" isRequired />
      <CamposPersona />
      <Input
        name="correo"
        type="email"
        inputMode="email"
        autoComplete="off"
        label="Correo"
        labelPlacement="outside-top"
        placeholder="nombre@arretech.com"
        variant="bordered"
        description="Con él inicia sesión. No se podrá cambiar después."
        isRequired
        validate={validarCorreo}
        errorMessage={mensajeError("Escribe el correo.")}
      />
      <CampoContrasenaNueva />
    </FormOverlay>
  );
}
