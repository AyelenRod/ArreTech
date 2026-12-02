import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { BitacoraView } from "@/features/bitacora/components/BitacoraView";
import { obtenerEventosBitacora } from "@/features/bitacora/services/bitacora.service";
import { tienePermiso } from "@/lib/auth/permisos";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Bitácora de auditoría",
};

export default async function BitacoraPage() {
  const sesion = await obtenerSesion();
  if (!tienePermiso(sesion.rol, "bitacora.ver")) {
    return <AvisoConsulta recurso="la bitácora" />;
  }

  const resultado = await obtenerEventosBitacora();
  if (resultado.estado !== "ok") {
    return (
      <AvisoConsulta recurso="la bitácora" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />
    );
  }
  return <BitacoraView eventos={resultado.datos} />;
}
