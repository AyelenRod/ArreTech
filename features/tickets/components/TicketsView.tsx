"use client";

import { ArrowRight, CircleCheckBig, Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { FiltrosTickets as Filtros, TabTickets, Ticket } from "../types";
import {
  calcularKpisTickets,
  columnasCsvTickets,
  estadosTicket,
  FILTROS_INICIALES,
  filtrarPorTab,
  filtrarTickets,
  obtenerOpcionesResponsable,
  obtenerOpcionesTipoEquipo,
  ordenarTickets,
  TABS_TICKETS,
  TAMANO_PAGINA,
} from "../utils";
import { crearColumnasTickets } from "./columnasTickets";
import { FiltrosTickets } from "./FiltrosTickets";
import { KpisTickets } from "./KpisTickets";
import { NuevoTicketDrawer, type OpcionesCliente } from "./NuevoTicketDrawer";

interface TicketsViewProps {
  ticketsIniciales: Ticket[];
  clientes: OpcionesCliente | null;
  usuarioActual: string;
  mostrarSoloMios: boolean;
  fechaCorte: string;
}

export function TicketsView({
  ticketsIniciales,
  clientes,
  usuarioActual,
  mostrarSoloMios,
  fechaCorte,
}: TicketsViewProps) {
  const [tickets, setTickets] = useState(ticketsIniciales);
  const [tab, setTab] = useState<TabTickets>("todos");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  const kpis = useMemo(() => calcularKpisTickets(tickets), [tickets]);
  const responsables = useMemo(() => obtenerOpcionesResponsable(tickets), [tickets]);
  const tiposEquipo = useMemo(() => obtenerOpcionesTipoEquipo(tickets), [tickets]);
  const columnas = useMemo(() => crearColumnasTickets(fechaCorte), [fechaCorte]);
  const filtrados = useMemo(
    () => filtrarTickets(tickets, tab, filtros, usuarioActual),
    [tickets, tab, filtros, usuarioActual],
  );

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<TabTickets>[] = TABS_TICKETS.map((valor) => ({
    valor,
    etiqueta: valor === "todos" ? "Todos" : estadosTicket[valor].etiqueta,
    conteo: filtrarPorTab(tickets, valor).length,
  }));

  const cambiarTab = (valor: TabTickets) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const reiniciarFiltros = (tabDestino: TabTickets) => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab(tabDestino);
  };

  const agregarTicket = (ticket: Ticket) => {
    setTickets((actuales) => ordenarTickets([ticket, ...actuales]));
    reiniciarFiltros("todos");
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Operación" }, { etiqueta: "Tickets de servicio" }]}
        titulo="Tickets de Reparación y Mantenimiento"
        descripcion="Seguimiento de equipos recibidos, en taller y pendientes de entrega."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("tickets-servicio", columnasCsvTickets, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            {clientes && (
              <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
                Abrir Nuevo Ticket
              </ActionButton>
            )}
          </>
        }
      />

      <KpisTickets kpis={kpis} />

      <FilterTabs
        opciones={opcionesTab}
        valor={tab}
        onChange={cambiarTab}
        etiquetaAccesible="Filtrar tickets por estado"
      />

      <FiltrosTickets
        filtros={filtros}
        responsables={responsables}
        tiposEquipo={tiposEquipo}
        mostrarSoloMios={mostrarSoloMios}
        onChange={cambiarFiltros}
        onLimpiar={() => reiniciarFiltros("todos")}
      />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="tickets"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(ticket) => ticket.uuid}
          etiquetaAccesible="Tickets de servicio"
          mensajeVacio={
            tickets.length === 0 ? "Aún no hay tickets registrados." : "No hay tickets que coincidan con los filtros."
          }
        />
      </TableCard>

      {kpis.porEntregar > 0 && (
        <ActionBanner
          tono="exito"
          icono={<CircleCheckBig />}
          titulo={`${kpis.porEntregar} ${kpis.porEntregar === 1 ? "equipo listo" : "equipos listos"} para entregar`}
          descripcion="Avisa al cliente y marca el ticket como entregado cuando recoja el equipo."
          acciones={
            <ActionButton iconoFinal={<ArrowRight />} onPress={() => reiniciarFiltros("terminado")}>
              Ver terminados
            </ActionButton>
          }
        />
      )}

      {clientes && (
        <NuevoTicketDrawer
          abierto={formularioAbierto}
          onCerrar={() => setFormularioAbierto(false)}
          onCreado={agregarTicket}
          clientes={clientes}
        />
      )}
    </>
  );
}
