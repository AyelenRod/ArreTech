import "server-only";
import { consultarApi } from "@/lib/api/con-sesion";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import type { Rol, Usuario } from "../types";
import { ordenarUsuarios } from "../utils";
import { aUsuario, type UsuarioApi } from "./usuarios.mapper";

export async function obtenerUsuarios(): Promise<ResultadoConsulta<Usuario[]>> {
  return consultarApi("/usuarios", (usuarios: UsuarioApi[]) => ordenarUsuarios(usuarios.map(aUsuario)));
}

export async function obtenerRoles(): Promise<ResultadoConsulta<Rol[]>> {
  return consultarApi("/roles", (roles: Rol[]) => roles);
}
