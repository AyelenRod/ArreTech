import { Banknote, ReceiptText, Store, UserCheck } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearMoneda, formatearNumero } from "@/lib/format";
import type { KpisVentas as Kpis } from "../types";

export function KpisVentas({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid>
      <StatCard titulo="Ventas registradas" valor={formatearNumero(kpis.numero)} icono={<ReceiptText />} />
      <StatCard
        titulo="Importe total"
        valor={<span className="break-words text-2xl">{formatearMoneda(kpis.importe)}</span>}
        icono={<Banknote />}
        tono="exito"
        tonoValor="neutro"
      />
      <StatCard titulo="Con cliente" valor={formatearNumero(kpis.conCliente)} icono={<UserCheck />} />
      <StatCard titulo="Anónimas" valor={formatearNumero(kpis.anonimas)} icono={<Store />} />
    </StatGrid>
  );
}
