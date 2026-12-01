import { AvisoConsulta } from "@/components/ui/AvisoConsulta";
import { obtenerProductos } from "@/features/inventario/services/productos.service";
import { obtenerOpcionesCliente, obtenerTickets } from "@/features/tickets/services/tickets.service";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/cn";
import { calcularResumenInventario, obtenerAlertas, obtenerTicketsActivos } from "../utils";
import { AccionesPanel } from "./AccionesPanel";
import { AlertasReabastecimiento } from "./AlertasReabastecimiento";
import { ResumenInventario } from "./ResumenInventario";
import { TicketsActivos } from "./TicketsActivos";

interface PanelViewProps {
  puedeVerTickets: boolean;
  puedeCrearTickets: boolean;
}

function AvisoDeBloque({ recurso, resultado }: { recurso: string; resultado: Exclude<ResultadoConsulta<unknown>, { estado: "ok" }> }) {
  return <AvisoConsulta recurso={recurso} mensajeError={resultado.estado === "error" ? resultado.mensaje : undefined} />;
}

export async function PanelView({ puedeVerTickets, puedeCrearTickets }: PanelViewProps) {
  const [productos, tickets, clientes] = await Promise.all([
    obtenerProductos(),
    puedeVerTickets ? obtenerTickets() : null,
    puedeCrearTickets ? obtenerOpcionesCliente() : null,
  ]);

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Centro de operaciones" }, { etiqueta: "Taller y Logística" }]}
        titulo="Panel de Control Operativo"
        descripcion="Resumen del inventario y de los tickets de servicio activos."
        acciones={<AccionesPanel clientes={clientes} />}
      />

      {productos.estado === "ok" && <ResumenInventario resumen={calcularResumenInventario(productos.datos)} />}

      <div className={cn("grid grid-cols-1 items-start gap-4", tickets && "xl:grid-cols-[minmax(0,1fr)_19rem]")}>
        {tickets &&
          (tickets.estado === "ok" ? (
            <TicketsActivos tickets={obtenerTicketsActivos(tickets.datos)} />
          ) : (
            <AvisoDeBloque recurso="los tickets" resultado={tickets} />
          ))}
        {productos.estado === "ok" ? (
          <AlertasReabastecimiento alertas={obtenerAlertas(productos.datos)} />
        ) : (
          <AvisoDeBloque recurso="los productos" resultado={productos} />
        )}
      </div>
    </>
  );
}
