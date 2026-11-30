import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { CatalogoView } from "@/features/inventario/components/CatalogoView";
import { obtenerProductos } from "@/features/inventario/services/productos.service";

export const metadata: Metadata = {
  title: "Catálogo y Refacciones",
};

export default async function CatalogoPage() {
  const resultado = await obtenerProductos();

  if (resultado.estado !== "ok") {
    return <AvisoConsulta recurso="productos" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />;
  }
  return <CatalogoView productosIniciales={resultado.datos} />;
}
