"use client";

import { useMemo, useState } from "react";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import type { Ticket } from "@/features/tickets/types";
import type { TabTicketsActivos } from "../types";
import { coincideBusqueda, filtrarPorGrupo, gruposTickets, TAMANO_PAGINA } from "../utils";
import { columnasTicketsActivos } from "./columnasTicketsActivos";

const TABS = Object.keys(gruposTickets) as TabTicketsActivos[];

export function TicketsActivos({ tickets }: { tickets: Ticket[] }) {
  const [tab, setTab] = useState<TabTicketsActivos>("todos");
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);

  const visibles = useMemo(
    () => filtrarPorGrupo(tickets, tab).filter((ticket) => coincideBusqueda(ticket, busqueda)),
    [tickets, tab, busqueda],
  );

  const totalPaginas = Math.max(1, Math.ceil(visibles.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<TabTicketsActivos>[] = TABS.map((valor) => ({
    valor,
    etiqueta: gruposTickets[valor].etiqueta,
    conteo: filtrarPorGrupo(tickets, valor).length,
  }));

  const cambiarTab = (valor: TabTicketsActivos) => {
    setTab(valor);
    setPagina(1);
  };

  const buscar = (valor: string) => {
    setBusqueda(valor);
    setPagina(1);
  };

  return (
    <TableCard
      titulo="Tickets activos"
      encabezado={
        <div className="-mb-4 sm:-mb-5">
          <FilterTabs variante="subrayado" opciones={opcionesTab} valor={tab} onChange={cambiarTab} />
        </div>
      }
      pie={
        <TablePagination
          pagina={paginaVisible}
          tamanoPagina={TAMANO_PAGINA}
          totalRegistros={visibles.length}
          onChange={setPagina}
          sustantivo="tickets activos"
        />
      }
    >
      <div className="border-b border-default-200 p-3">
        <FilterBar
          busqueda={busqueda}
          onBusquedaChange={buscar}
          placeholder="Buscar por referencia, cliente o equipo"
        />
      </div>
      <DataTable
        etiquetaAccesible="Tickets activos"
        columnas={columnasTicketsActivos}
        filas={paginar(visibles, paginaVisible, TAMANO_PAGINA)}
        obtenerClave={(ticket) => ticket.uuid}
        mensajeVacio={tickets.length === 0 ? "No hay tickets activos." : "No hay tickets que coincidan con los filtros."}
      />
    </TableCard>
  );
}
