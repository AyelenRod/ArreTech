import type { Metadata } from "next";
import { ClientesView } from "@/features/clientes/components/ClientesView";
import { obtenerClientes, obtenerFechaCorte } from "@/features/clientes/services/clientes.service";

export const metadata: Metadata = {
  title: "Clientes",
};

export default async function ClientesPage() {
  const [clientes, fechaCorte] = await Promise.all([obtenerClientes(), obtenerFechaCorte()]);

  return <ClientesView clientes={clientes} fechaCorte={fechaCorte} />;
}
