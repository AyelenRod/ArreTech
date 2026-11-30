import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { obtenerIniciales } from "../format";
import type { SesionUsuario, UsuarioSesion } from "./tipos";
import { COOKIE_TOKEN, COOKIE_USUARIO, obtenerExpiracion, RUTA_LOGIN } from "./token";

export async function guardarSesion(token: string, usuario: UsuarioSesion, recordar: boolean): Promise<void> {
  const almacen = await cookies();
  const opciones = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: recordar ? (obtenerExpiracion(token) ?? undefined) : undefined,
  };

  almacen.set(COOKIE_TOKEN, token, opciones);
  almacen.set(COOKIE_USUARIO, JSON.stringify(usuario), opciones);
}

export async function borrarSesion(): Promise<void> {
  const almacen = await cookies();
  almacen.delete(COOKIE_TOKEN);
  almacen.delete(COOKIE_USUARIO);
}

export async function exigirToken(): Promise<string> {
  const token = (await cookies()).get(COOKIE_TOKEN)?.value;
  if (!token) redirect(RUTA_LOGIN);
  return token;
}

export async function obtenerSesion(): Promise<SesionUsuario> {
  const guardado = (await cookies()).get(COOKIE_USUARIO)?.value;
  if (!guardado) redirect(RUTA_LOGIN);

  const usuario = JSON.parse(guardado) as UsuarioSesion;
  return { ...usuario, iniciales: obtenerIniciales(usuario.nombre, usuario.apellido) };
}
