import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { UsuariosView } from "@/features/usuarios/components/UsuariosView";
import { obtenerRoles, obtenerUsuarios } from "@/features/usuarios/services/usuarios.service";

export const metadata: Metadata = {
  title: "Usuarios y Roles",
};

export default async function UsuariosPage() {
  const [usuarios, roles] = await Promise.all([obtenerUsuarios(), obtenerRoles()]);

  if (usuarios.estado !== "ok") {
    return <AvisoConsulta recurso="usuarios" mensajeError={usuarios.estado === "error" ? usuarios.mensaje : undefined} />;
  }
  if (roles.estado !== "ok") {
    return <AvisoConsulta recurso="roles" mensajeError={roles.estado === "error" ? roles.mensaje : undefined} />;
  }
  return <UsuariosView usuarios={usuarios.datos} roles={roles.datos} />;
}
