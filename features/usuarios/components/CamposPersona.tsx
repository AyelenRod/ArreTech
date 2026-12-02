import { Input } from "@heroui/react";
import { mensajeError } from "./mensajesFormulario";
import type { Usuario } from "../types";

export function CamposPersona({ usuario }: { usuario?: Usuario }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          name="nombre"
          label="Nombre"
          labelPlacement="outside-top"
          placeholder="Ej. Juan"
          variant="bordered"
          defaultValue={usuario?.nombre}
          isRequired
          errorMessage={mensajeError("Escribe el nombre.")}
        />
        <Input
          name="apellido"
          label="Apellido"
          labelPlacement="outside-top"
          placeholder="Ej. Pérez"
          variant="bordered"
          defaultValue={usuario?.apellido}
          isRequired
          errorMessage={mensajeError("Escribe el apellido.")}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          name="numeroEmpleado"
          label="Número de empleado"
          labelPlacement="outside-top"
          placeholder="Ej. EMP-010"
          variant="bordered"
          defaultValue={usuario?.numeroEmpleado ?? ""}
          description="Opcional."
        />
        <Input
          name="telefono"
          type="tel"
          label="Teléfono"
          labelPlacement="outside-top"
          placeholder="+52 961 123 4567"
          variant="bordered"
          defaultValue={usuario?.telefono ?? ""}
          description="Opcional."
        />
      </div>
    </>
  );
}
