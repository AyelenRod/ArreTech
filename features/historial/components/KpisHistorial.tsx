import { Banknote, ClipboardList, ReceiptText, Ticket } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearMoneda, formatearNumero } from "@/lib/format";
import type { KpisHistorial as Kpis } from "../types";

export function KpisHistorial({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard titulo="Total de operaciones" valor={formatearNumero(kpis.total)} icono={<ClipboardList />} />
      <StatCard
        titulo="Tickets"
        valor={formatearNumero(kpis.tickets)}
        icono={<Ticket />}
        tono="primario"
        tonoValor="neutro"
      />
      <StatCard
        titulo="Ventas"
        valor={formatearNumero(kpis.ventas)}
        icono={<ReceiptText />}
        tono="exito"
        tonoValor="neutro"
      />
      <StatCard
        titulo="Importe vendido"
        valor={<span className="whitespace-nowrap">{formatearMoneda(kpis.importeVentas)}</span>}
        icono={<Banknote />}
        tono="destacado"
        tonoValor="neutro"
        detalle="Suma de las ventas directas"
      />
    </StatGrid>
  );
}
