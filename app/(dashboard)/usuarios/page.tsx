import type { Metadata } from "next";
import { UsuariosView } from "@/features/usuarios/components/UsuariosView";
import { obtenerFechaCorte, obtenerUsuarios } from "@/features/usuarios/services/usuarios.service";

export const metadata: Metadata = {
  title: "Usuarios y Roles",
};

export default async function UsuariosPage() {
  const [usuarios, fechaCorte] = await Promise.all([obtenerUsuarios(), obtenerFechaCorte()]);

  return <UsuariosView usuarios={usuarios} fechaCorte={fechaCorte} />;
}
