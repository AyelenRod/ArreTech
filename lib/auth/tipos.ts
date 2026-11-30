export type RolSistema = "Administrador" | "Bodega" | "Ventas/Caja" | "Técnicos";

export interface UsuarioSesion {
  uuid: string;
  nombre: string;
  apellido: string;
  correo: string;
  rol: RolSistema;
}

export interface SesionUsuario extends UsuarioSesion {
  iniciales: string;
}
