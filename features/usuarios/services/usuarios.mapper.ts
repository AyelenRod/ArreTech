import type { CambiosUsuario, NuevoUsuario, Usuario } from "../types";

export type UsuarioApi = Omit<Usuario, "numeroEmpleado"> & { numero_empleado: string | null };

export function aUsuario({ numero_empleado, ...usuario }: UsuarioApi): Usuario {
  return { ...usuario, numeroEmpleado: numero_empleado };
}

export function aSolicitudUsuario<T extends NuevoUsuario | CambiosUsuario>({ rolUuid, numeroEmpleado, ...resto }: T) {
  return {
    ...resto,
    ...(rolUuid !== undefined && { rol_uuid: rolUuid }),
    ...(numeroEmpleado !== undefined && { numero_empleado: numeroEmpleado }),
  };
}
