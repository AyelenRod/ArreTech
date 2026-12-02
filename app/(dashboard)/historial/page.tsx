import type { Metadata } from "next";
import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { HistorialView } from "@/features/historial/components/HistorialView";
import { obtenerOperaciones } from "@/features/historial/services/historial.service";

export const metadata: Metadata = {
  title: "Historial de operaciones",
};

export default async function HistorialPage() {
  const resultado = await obtenerOperaciones();

  if (resultado.estado !== "ok") {
    return (
      <AvisoConsulta recurso="el historial" mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />
    );
  }
  return <HistorialView operaciones={resultado.datos} />;
}
