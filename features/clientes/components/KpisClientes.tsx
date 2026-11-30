import { ClipboardList, Mail, Phone } from "lucide-react";
import { StatCard, StatGrid } from "@/components/ui/StatCard";
import { formatearNumero } from "@/lib/format";
import type { KpisClientes as Kpis } from "../types";

export function KpisClientes({ kpis }: { kpis: Kpis }) {
  return (
    <StatGrid columnas={3}>
      <StatCard titulo="Total clientes" valor={formatearNumero(kpis.total)} icono={<ClipboardList />} />
      <StatCard titulo="Con teléfono" valor={formatearNumero(kpis.conTelefono)} icono={<Phone />} />
      <StatCard titulo="Con correo" valor={formatearNumero(kpis.conCorreo)} icono={<Mail />} />
    </StatGrid>
  );
}
