import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { IndicadorCarga } from "@/components/ui/IndicadorCarga";
import { obtenerSesion } from "@/lib/auth/sesion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<IndicadorCarga mensaje="Cargando…" />}>
      <PanelConSesion>{children}</PanelConSesion>
    </Suspense>
  );
}

async function PanelConSesion({ children }: { children: React.ReactNode }) {
  const sesion = await obtenerSesion();

  return <AppShell sesion={sesion}>{children}</AppShell>;
}
