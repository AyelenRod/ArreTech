import { CircleCheck, ClipboardList, Timer, Wrench } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisBitacora as Kpis } from "../types";

export function KpisBitacora({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard titulo="Total eventos" valor={formatearNumero(kpis.total)} icono={<ClipboardList />} />
      <StatCard titulo="Hoy" valor={formatearNumero(kpis.hoy)} icono={<Wrench />} />
      <StatCard titulo="Inicios de sesión" valor={formatearNumero(kpis.iniciosSesionHoy)} icono={<CircleCheck />} />
      <StatCard
        titulo="Cambios críticos"
        valor={formatearNumero(kpis.criticosHoy)}
        icono={<Timer />}
        tono="destacado"
        tonoValor="neutro"
      />
    </StatGrid>
  );
}
