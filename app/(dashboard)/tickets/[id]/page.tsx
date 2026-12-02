import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { TicketDetalleView } from "@/features/tickets/components/detalle/TicketDetalleView";
import { obtenerTecnicos, obtenerTicket } from "@/features/tickets/services/tickets.service";
import { esTicketAbierto, esUuid } from "@/features/tickets/utils";
import { obtenerProductos } from "@/features/inventario/services/productos.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Detalle de ticket",
};

export default async function TicketPage({ params }: PageProps<"/tickets/[id]">) {
  const { id } = await params;
  if (!esUuid(id)) notFound();

  const [resultado, sesion] = await Promise.all([obtenerTicket(id), obtenerSesion()]);
  if (resultado.estado !== "ok") {
    if (resultado.codigo === "NOT_FOUND") notFound();
    return (
      <AvisoConsulta recurso="tickets" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />
    );
  }

  const ticket = resultado.datos;
  const abierto = esTicketAbierto(ticket);
  // Asignar técnico, entregar, cancelar y editar la falla son tareas de mostrador (Administrador y Ventas/Caja).
  const recepcion = tienePermiso(sesion.rol, "tickets.crear");
  // tickets.piezas cubre a Administrador y Técnicos; de ellos solo el Administrador también es de mostrador
  // y puede en cualquier ticket. Un Técnico, solo si es el asignado a este ticket.
  const piezas = tienePermiso(sesion.rol, "tickets.piezas") && (recepcion || ticket.tecnicoUuid === sesion.uuid);
  const permisos = {
    editar: tienePermiso(sesion.rol, "tickets.editar"),
    editarDescripcion: recepcion,
    piezas,
    recepcion,
  };
  const [tecnicos, productos] = await Promise.all([
    abierto && permisos.editar && permisos.recepcion ? obtenerTecnicos() : null,
    abierto && permisos.piezas ? obtenerProductos() : null,
  ]);

  return <TicketDetalleView ticketInicial={ticket} permisos={permisos} tecnicos={tecnicos} productos={productos} />;
}
