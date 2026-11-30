"use server";

import { redirect } from "next/navigation";
import { rutaInicial } from "@/config/navigation";
import { ErrorApi, solicitarApi } from "@/lib/api/cliente";
import { borrarSesion, guardarSesion } from "@/lib/auth/sesion";
import type { UsuarioSesion } from "@/lib/auth/tipos";
import { RUTA_LOGIN } from "@/lib/auth/token";

interface Credenciales {
  correo: string;
  contrasena: string;
  recordar: boolean;
}

interface RespuestaLogin {
  access_token: string;
  usuario: UsuarioSesion;
}

export async function iniciarSesion({ correo, contrasena, recordar }: Credenciales): Promise<{ error: string }> {
  try {
    const { access_token, usuario } = await solicitarApi<RespuestaLogin>("/auth/login", {
      metodo: "POST",
      cuerpo: { correo, contrasena },
    });
    await guardarSesion(access_token, usuario, recordar);
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect(rutaInicial);
}

export async function cerrarSesion(): Promise<void> {
  await borrarSesion();
  redirect(RUTA_LOGIN);
}
