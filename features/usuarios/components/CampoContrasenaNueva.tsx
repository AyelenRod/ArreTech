"use client";

import { Input } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export function CampoContrasenaNueva() {
  const [visible, setVisible] = useState(false);
  const Icono = visible ? EyeOff : Eye;

  return (
    <Input
      name="contrasena"
      type={visible ? "text" : "password"}
      label="Contraseña"
      labelPlacement="outside-top"
      placeholder="Contraseña inicial"
      autoComplete="new-password"
      variant="bordered"
      isRequired
      errorMessage="Escribe la contraseña."
      description="Compártela con la persona; no se podrá consultar después."
      endContent={
        <button
          type="button"
          onClick={() => setVisible((actual) => !actual)}
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={visible}
          className="shrink-0 rounded text-default-400 outline-primary hover:text-default-600"
        >
          <Icono className="size-4" aria-hidden />
        </button>
      }
    />
  );
}
