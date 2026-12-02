"use client";

import { Input } from "@heroui/react";
import { useState } from "react";
import type { OpcionSelect } from "@/components/ui/FilterBar";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import { actualizarUsuario } from "../services/usuarios.actions";
import type { Usuario } from "../types";
import { calcularCambiosUsuario, obtenerCamposNoVaciados, opcionesEstado } from "../utils";
import { CamposPersona } from "./CamposPersona";

interface EditarUsuarioDrawerProps {
  abierto: boolean;
  usuario: Usuario;
  rolUuidActual: string | null;
  esCuentaPropia: boolean;
  opcionesRol: OpcionSelect[];
  onCerrar: () => void;
  onActualizado: (usuario: Usuario) => void;
}

export function EditarUsuarioDrawer({
  abierto,
  usuario,
  rolUuidActual,
  esCuentaPropia,
  opcionesRol,
  onCerrar,
  onActualizado,
}: EditarUsuarioDrawerProps) {
  /** Remonta los campos tras guardar para que muestren lo que devolvió el backend aunque el usuario no cambie. */
  const [guardados, setGuardados] = useState(0);

  const enviar = async (datos: DatosFormulario) => {
    const cambios = calcularCambiosUsuario(usuario, rolUuidActual, datos);
    if (Object.keys(cambios).length === 0) return;

    const resultado = await actualizarUsuario(usuario.uuid, cambios);
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onActualizado(resultado.datos);
    setGuardados((n) => n + 1);

    const noVaciados = obtenerCamposNoVaciados(cambios, resultado.datos);
    if (noVaciados.length > 0) {
      const aviso = `El servidor no permite dejar vacío: ${noVaciados.join(" y ")}. Se conservó el valor anterior.`;
      throw new Error(
        Object.keys(cambios).length > noVaciados.length ? `${aviso} Los demás cambios sí se guardaron.` : aviso,
      );
    }
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Editar usuario"
      descripcion={
        esCuentaPropia
          ? "Es tu cuenta: el rol y el estado no se pueden cambiar desde aquí."
          : "Actualiza los datos, el rol o el estado de la cuenta."
      }
      textoEnviar="Guardar cambios"
      onEnviar={enviar}
    >
      {!esCuentaPropia && (
        <FormSelect
          name="rolUuid"
          etiqueta="Rol"
          opciones={opcionesRol}
          placeholder="Selecciona un rol"
          valorInicial={rolUuidActual ?? undefined}
          isRequired
        />
      )}
      <CamposPersona key={guardados} usuario={usuario} />
      <Input
        label="Correo"
        labelPlacement="outside-top"
        variant="bordered"
        value={usuario.correo}
        description="El correo no se puede cambiar."
        isDisabled
      />
      {!esCuentaPropia && (
        <FormSelect
          name="estado"
          etiqueta="Estado"
          opciones={opcionesEstado}
          valorInicial={usuario.estado}
          isRequired
          descripcion="Inactivo: sigue en la lista pero no puede iniciar sesión. Se puede reactivar."
        />
      )}
    </FormOverlay>
  );
}
