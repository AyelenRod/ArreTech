import { CircleAlert, ClipboardList, PackageCheck, TriangleAlert } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisCatalogo as Kpis } from "../types";

export function KpisCatalogo({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard
        titulo="Total productos"
        valor={formatearNumero(kpis.total)}
        icono={<ClipboardList />}
        detalle="Productos en catálogo"
      />
      <StatCard
        titulo="Stock suficiente"
        valor={formatearNumero(kpis.suficiente)}
        icono={<PackageCheck />}
        tono="exito"
        detalle="En el mínimo o por encima"
      />
      <StatCard
        titulo="Stock bajo"
        valor={formatearNumero(kpis.bajo)}
        icono={<TriangleAlert />}
        tono="advertencia"
        detalle="Por debajo del mínimo, con existencias"
      />
      <StatCard
        titulo="Agotados"
        valor={formatearNumero(kpis.agotado)}
        icono={<CircleAlert />}
        tono="peligro"
        destacado={kpis.agotado > 0}
        detalle="Sin existencias"
      />
    </StatGrid>
  );
}
