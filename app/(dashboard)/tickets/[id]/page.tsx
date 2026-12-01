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
  const puedeEditar = abierto && tienePermiso(sesion.rol, "tickets.editar");
  const puedeGestionarPiezas = abierto && tienePermiso(sesion.rol, "tickets.piezas");
  const [tecnicos, productos] = await Promise.all([
    puedeEditar ? obtenerTecnicos() : null,
    puedeGestionarPiezas ? obtenerProductos() : null,
  ]);

  return (
    <TicketDetalleView
      ticket={ticket}
      puedeEditar={puedeEditar}
      puedeGestionarPiezas={puedeGestionarPiezas}
      tecnicos={tecnicos}
      productos={productos}
    />
  );
}
