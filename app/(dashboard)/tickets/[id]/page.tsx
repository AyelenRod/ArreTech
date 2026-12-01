import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { TicketDetalleView } from "@/features/tickets/components/detalle/TicketDetalleView";
import { obtenerTicket } from "@/features/tickets/services/tickets.service";

export const metadata: Metadata = {
  title: "Detalle de ticket",
};

export default async function TicketPage({ params }: PageProps<"/tickets/[id]">) {
  const { id } = await params;
  const resultado = await obtenerTicket(id);

  if (resultado.estado === "ok") return <TicketDetalleView ticket={resultado.datos} />;
  if (resultado.codigo === "NOT_FOUND" || resultado.codigo === "VALIDATION_ERROR") notFound();

  return (
    <AvisoConsulta recurso="tickets" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />
  );
}
