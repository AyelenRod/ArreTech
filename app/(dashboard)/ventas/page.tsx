import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { obtenerClientes } from "@/features/clientes/services/clientes.service";
import { obtenerProductos } from "@/features/inventario/services/productos.service";
import { VentasView } from "@/features/ventas/components/VentasView";
import { obtenerVentas } from "@/features/ventas/services/ventas.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Ventas directas",
};

export default async function VentasPage() {
  const { rol } = await obtenerSesion();
  if (!tienePermiso(rol, "ventas.gestionar")) return <AvisoConsulta recurso="ventas" />;

  const [ventas, productos, clientes] = await Promise.all([obtenerVentas(), obtenerProductos(), obtenerClientes()]);

  if (ventas.estado !== "ok") {
    return <AvisoConsulta recurso="ventas" mensajeError={ventas.estado === "error" ? ventas.mensaje : undefined} />;
  }
  return (
    <VentasView
      ventasIniciales={ventas.datos}
      productosIniciales={productos.estado === "ok" ? productos.datos : null}
      clientes={clientes.estado === "ok" ? clientes.datos : null}
    />
  );
}
