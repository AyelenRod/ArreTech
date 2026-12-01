import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { obtenerClientes } from "@/features/clientes/services/clientes.service";
import type { OpcionesCliente } from "@/features/tickets/components/NuevoTicketDrawer";
import { TicketsView } from "@/features/tickets/components/TicketsView";
import { obtenerTickets } from "@/features/tickets/services/tickets.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Tickets de servicio",
};

async function obtenerOpcionesCliente(): Promise<OpcionesCliente> {
  const resultado = await obtenerClientes();
  if (resultado.estado !== "ok") return { opciones: [], error: resultado.mensaje };
  return { opciones: resultado.datos.map(({ uuid, nombre }) => ({ valor: uuid, etiqueta: nombre })) };
}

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
