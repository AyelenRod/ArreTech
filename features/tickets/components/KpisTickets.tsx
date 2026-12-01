import { CircleCheckBig, ClipboardList, PackageSearch, Wrench } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisTickets as Kpis } from "../types";

export function KpisTickets({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard
        titulo="Tickets activos"
        valor={formatearNumero(kpis.activos)}
        icono={<ClipboardList />}
        detalle="Sin entregar ni cancelar"
      />
      <StatCard
        titulo="En taller"
        valor={formatearNumero(kpis.enTaller)}
        icono={<Wrench />}
        tono="primario"
        detalle="En diagnóstico o reparación"
      />
      <StatCard
        titulo="Esperando pieza"
        valor={formatearNumero(kpis.esperandoPieza)}
        icono={<PackageSearch />}
        tono="advertencia"
        detalle="Reparación detenida"
      />
      <StatCard
        titulo="Por entregar"
        valor={formatearNumero(kpis.porEntregar)}
        icono={<CircleCheckBig />}
        tono="exito"
        detalle="Terminados"
      />
    </StatGrid>
  );
}
