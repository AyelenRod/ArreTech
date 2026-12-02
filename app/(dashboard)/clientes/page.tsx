import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { ClientesView } from "@/features/clientes/components/ClientesView";
import { obtenerClientes } from "@/features/clientes/services/clientes.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Clientes",
};

export default async function ClientesPage() {
  const [resultado, sesion] = await Promise.all([obtenerClientes(), obtenerSesion()]);

  if (resultado.estado !== "ok") {
    return <AvisoConsulta recurso="clientes" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />;
  }
  return <ClientesView clientesIniciales={resultado.datos} puedeGestionar={tienePermiso(sesion.rol, "clientes.gestionar")} />;
}
