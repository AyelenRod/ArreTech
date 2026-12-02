import type { Metadata } from "next";
import { PanelView } from "@/features/panel";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Panel de Control",
};

export default async function PanelPage() {
  const { rol } = await obtenerSesion();

  return (
    <PanelView
      puedeVerTickets={tienePermiso(rol, "tickets.ver")}
      puedeCrearTickets={tienePermiso(rol, "tickets.crear")}
    />
  );
}
