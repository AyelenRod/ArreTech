import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { MovimientosView } from "@/features/inventario/components/MovimientosView";
import { obtenerMovimientos } from "@/features/inventario/services/movimientos.service";
import { obtenerProductos } from "@/features/inventario/services/productos.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Movimientos de inventario",
};

export default async function MovimientosPage() {
  const sesion = await obtenerSesion();
  if (!tienePermiso(sesion.rol, "movimientos.gestionar")) {
    return <AvisoConsulta recurso="movimientos" />;
  }

  const [movimientos, productos] = await Promise.all([obtenerMovimientos(), obtenerProductos()]);
  if (movimientos.estado !== "ok") {
    return <AvisoConsulta recurso="movimientos" mensajeError={movimientos.estado === "error" ? movimientos.mensaje : undefined} />;
  }
  if (productos.estado !== "ok") {
    return <AvisoConsulta recurso="productos" mensajeError={productos.estado === "error" ? productos.mensaje : undefined} />;
  }
  return <MovimientosView movimientosIniciales={movimientos.datos} productosIniciales={productos.datos} sesion={sesion} />;
}
