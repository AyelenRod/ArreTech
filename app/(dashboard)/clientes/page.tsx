import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { ClientesView } from "@/features/clientes/components/ClientesView";
import { obtenerClientes } from "@/features/clientes/services/clientes.service";

export const metadata: Metadata = {
  title: "Clientes",
};

export default async function ClientesPage() {
  const resultado = await obtenerClientes();

  if (resultado.estado !== "ok") {
    return <AvisoConsulta recurso="clientes" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />;
  }
  return <ClientesView clientesIniciales={resultado.datos} />;
}
