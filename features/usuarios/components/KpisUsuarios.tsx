import { CircleCheck, ClipboardList, Timer, Wrench } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisUsuarios as Kpis } from "../types";

export function KpisUsuarios({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard titulo="Total usuarios" valor={formatearNumero(kpis.total)} icono={<ClipboardList />} />
      <StatCard titulo="Activos" valor={formatearNumero(kpis.activos)} icono={<Wrench />} />
      <StatCard titulo="Administradores" valor={formatearNumero(kpis.administradores)} icono={<CircleCheck />} />
      <StatCard
        titulo="Técnicos"
        valor={formatearNumero(kpis.tecnicos)}
        icono={<Timer />}
        tono="destacado"
        tonoValor="neutro"
      />
    </StatGrid>
  );
}
