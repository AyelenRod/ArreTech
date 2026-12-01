import { CircleAlert, CircleCheck, Package, TriangleAlert } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatearNumero, formatearPorcentaje } from "@/lib/format";
import type { ResumenInventario as Resumen } from "../types";

export function ResumenInventario({ resumen }: { resumen: Resumen }) {
  return (
    <StatGrid>
      <StatCard
        titulo="Total de productos"
        valor={formatearNumero(resumen.total)}
        icono={<Package />}
        detalle="Productos en catálogo"
      />
      <StatCard
        titulo="Stock suficiente"
        valor={formatearNumero(resumen.suficientes)}
        icono={<CircleCheck />}
        tono="exito"
        tonoValor="neutro"
        detalle={
          <StatusBadge etiqueta={`${formatearPorcentaje(resumen.cobertura)} cobertura`} tono="exito" conPunto={false} />
        }
      />
      <StatCard
        titulo="Stock bajo"
        valor={formatearNumero(resumen.bajos)}
        icono={<TriangleAlert />}
        tono="advertencia"
        detalle={<StatusBadge etiqueta="Por reabastecer" tono="advertencia" conPunto={false} />}
      />
      <StatCard
        titulo="Agotados"
        valor={formatearNumero(resumen.agotados)}
        icono={<CircleAlert />}
        tono="peligro"
        destacado={resumen.agotados > 0}
        detalle={<StatusBadge etiqueta="Sin existencias" tono="peligro" conPunto={false} />}
      />
    </StatGrid>
  );
}
