"use server";

import { enviarApi } from "@/lib/api/con-sesion";
import type { ResultadoAccion } from "@/lib/api/resultados";
import type { CambiosUsuario, NuevoUsuario, Usuario } from "../types";
import { aSolicitudUsuario, aUsuario } from "./usuarios.mapper";

export async function crearUsuario(datos: NuevoUsuario): Promise<ResultadoAccion<Usuario>> {
  return enviarApi("/usuarios", aSolicitudUsuario(datos), aUsuario);
}

export async function actualizarUsuario(uuid: string, cambios: CambiosUsuario): Promise<ResultadoAccion<Usuario>> {
  return enviarApi(`/usuarios/${encodeURIComponent(uuid)}`, aSolicitudUsuario(cambios), aUsuario, "PATCH");
}

export async function darDeBajaUsuario(uuid: string): Promise<ResultadoAccion<null>> {
  return enviarApi(`/usuarios/${encodeURIComponent(uuid)}`, undefined, () => null, "DELETE");
}
