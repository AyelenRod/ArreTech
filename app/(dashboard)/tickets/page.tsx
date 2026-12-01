import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { TicketsView } from "@/features/tickets/components/TicketsView";
import { obtenerOpcionesCliente, obtenerTickets } from "@/features/tickets/services/tickets.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Tickets de servicio",
};

export default async function TicketsPage() {
  const sesion = await obtenerSesion();
  const [tickets, clientes] = await Promise.all([
    obtenerTickets(),
    tienePermiso(sesion.rol, "tickets.crear") ? obtenerOpcionesCliente() : null,
  ]);

  if (tickets.estado !== "ok") {
    return <AvisoConsulta recurso="tickets" mensajeError={tickets.estado === "error" ? tickets.mensaje : undefined} />;
  }

  return (
    <TicketsView
      ticketsIniciales={tickets.datos}
      clientes={clientes}
      usuarioActual={sesion.uuid}
      mostrarSoloMios={sesion.rol === "Técnicos"}
      fechaCorte={new Date().toISOString()}
    />
  );
}
