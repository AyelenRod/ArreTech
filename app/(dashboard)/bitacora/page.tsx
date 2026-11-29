import type { Metadata } from "next";
import { BitacoraView } from "@/features/bitacora/components/BitacoraView";
import { obtenerEventos, obtenerFechaCorte } from "@/features/bitacora/services/bitacora.service";

export const metadata: Metadata = {
  title: "Bitácora de auditoría",
};

export default async function BitacoraPage() {
  const [eventos, fechaCorte] = await Promise.all([obtenerEventos(), obtenerFechaCorte()]);

  return <BitacoraView eventos={eventos} fechaCorte={fechaCorte} />;
}
