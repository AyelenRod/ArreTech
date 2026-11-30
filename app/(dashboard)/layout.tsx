import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { IndicadorCarga } from "@/components/ui/IndicadorCarga";
import { obtenerSesion } from "@/lib/auth/sesion";
import { obtenerEstadoSistema, obtenerNotificaciones } from "@/lib/mock-sistema";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<IndicadorCarga mensaje="Cargando…" />}>
      <PanelConSesion>{children}</PanelConSesion>
    </Suspense>
  );
}

async function PanelConSesion({ children }: { children: React.ReactNode }) {
  const [sesion, estadoSistema, notificaciones] = await Promise.all([
    obtenerSesion(),
    obtenerEstadoSistema(),
    obtenerNotificaciones(),
  ]);

  return (
    <AppShell sesion={sesion} estadoSistema={estadoSistema} notificaciones={notificaciones}>
      {children}
    </AppShell>
  );
}
