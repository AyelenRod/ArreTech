import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/cn";
import { obtenerIndicadores, obtenerOrdenesActivas, obtenerReabastecimiento } from "../services/panelService";
import { AccionesPanel } from "./AccionesPanel";
import { AlertasReabastecimiento } from "./AlertasReabastecimiento";
import { OrdenesActivas } from "./OrdenesActivas";
import { ResumenInventario } from "./ResumenInventario";

interface PanelViewProps {
  puedeVerTickets: boolean;
  puedeCrearTickets: boolean;
}

export async function PanelView({ puedeVerTickets, puedeCrearTickets }: PanelViewProps) {
  const [indicadores, ordenes, reabastecimiento] = await Promise.all([
    obtenerIndicadores(),
    puedeVerTickets ? obtenerOrdenesActivas() : null,
    obtenerReabastecimiento(),
  ]);

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Centro de operaciones" }, { etiqueta: "Taller y Logística" }]}
        titulo="Panel de Control Operativo"
        descripcion="Métricas en tiempo real de inventarios, servicios y estado de operaciones"
        acciones={<AccionesPanel puedeCrearTickets={puedeCrearTickets} />}
      />
      <ResumenInventario indicadores={indicadores} />
      <div className={cn("grid grid-cols-1 items-start gap-4", ordenes && "xl:grid-cols-[minmax(0,1fr)_19rem]")}>
        {ordenes && <OrdenesActivas ordenes={ordenes} />}
        <AlertasReabastecimiento reabastecimiento={reabastecimiento} />
      </div>
    </>
  );
}
