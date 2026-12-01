export type EstadoUsuario = "activo" | "inactivo";

export interface Usuario {
  uuid: string;
  numeroEmpleado: string | null;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string | null;
  estado: EstadoUsuario;
  rol: string;
}

export interface Rol {
  uuid: string;
  nombre: string;
  descripcion: string | null;
}

export interface FiltrosUsuarios {
  busqueda: string;
  rol: string;
  estado: EstadoUsuario | "";
}

export interface KpisUsuarios {
  total: number;
  activos: number;
  administradores: number;
  tecnicos: number;
}

export interface NuevoUsuario {
  rolUuid: string;
  numeroEmpleado: string | null;
  nombre: string;
  apellido: string;
  correo: string;
  contrasena: string;
  telefono: string | null;
}

export type CambiosUsuario = Partial<
  Pick<NuevoUsuario, "rolUuid" | "numeroEmpleado" | "nombre" | "apellido" | "telefono"> & { estado: EstadoUsuario }
>;
