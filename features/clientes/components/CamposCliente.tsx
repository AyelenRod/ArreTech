"use client";

import { Input } from "@heroui/react";
import type { Cliente } from "../types";
import { mensajeError } from "./mensajesFormulario";

/** Campos compartidos por el alta y la edición; con `cliente` se precargan sus valores. */
export function CamposCliente({ cliente }: { cliente?: Cliente }) {
  return (
    <>
      <Input
        name="nombre"
        label="Nombre o razón social"
        labelPlacement="outside-top"
        placeholder="Ej. Consultoría Ramos S.A. de C.V."
        variant="bordered"
        maxLength={150}
        isRequired
        defaultValue={cliente?.nombre}
        errorMessage={mensajeError("Escribe el nombre del cliente.")}
      />
      <Input
        name="telefono"
        type="tel"
        label="Teléfono"
        labelPlacement="outside-top"
        placeholder="+52 961 123 4567"
        variant="bordered"
        maxLength={20}
        defaultValue={cliente?.telefono ?? ""}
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
        defaultValue={cliente?.correo ?? ""}
      />
    </>
  );
}
