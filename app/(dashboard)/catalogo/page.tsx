import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { CatalogoView } from "@/features/inventario/components/CatalogoView";
import { obtenerProductos } from "@/features/inventario/services/productos.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Catálogo y Refacciones",
};

export default async function CatalogoPage() {
  const [resultado, sesion] = await Promise.all([obtenerProductos(), obtenerSesion()]);

  if (resultado.estado !== "ok") {
    return <AvisoConsulta recurso="productos" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />;
  }
  return <CatalogoView productosIniciales={resultado.datos} puedeGestionar={tienePermiso(sesion.rol, "productos.gestionar")} />;
}
