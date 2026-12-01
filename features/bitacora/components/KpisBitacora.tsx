import { ClipboardList, Layers, Users } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisBitacora as Kpis } from "../types";
import { obtenerPluralEntidad } from "../utils";

export function KpisBitacora({ kpis }: { kpis: Kpis }) {
  const entidad = kpis.entidadFrecuente;

  return (
    <StatGrid columnas={3}>
      <StatCard titulo="Total eventos" valor={formatearNumero(kpis.total)} icono={<ClipboardList />} />
      <StatCard titulo="Usuarios distintos" valor={formatearNumero(kpis.usuariosDistintos)} icono={<Users />} />
      <StatCard
        titulo="Entidad más frecuente"
        valor={formatearNumero(kpis.eventosEntidadFrecuente)}
        icono={<Layers />}
        tono="destacado"
        tonoValor="neutro"
        detalle={entidad ? `Eventos de ${obtenerPluralEntidad(entidad).toLowerCase()}` : "Sin eventos"}
      />
    </StatGrid>
  );
}
