"use client";

import { Download } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { FiltrosHistorial as Filtros, Operacion, TabHistorial } from "../types";
import {
  calcularKpisHistorial,
  columnasCsvHistorial,
  FILTROS_INICIALES,
  filtrarOperaciones,
  filtrarPorTab,
  obtenerOpcionesResponsable,
  tabsHistorial,
  TAMANO_PAGINA,
} from "../utils";
import { columnasHistorial } from "./columnasHistorial";
import { FiltrosHistorial } from "./FiltrosHistorial";
import { KpisHistorial } from "./KpisHistorial";

const TABS = Object.keys(tabsHistorial) as TabHistorial[];

export function HistorialView({ operaciones }: { operaciones: Operacion[] }) {
  const [tab, setTab] = useState<TabHistorial>("todos");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisHistorial(operaciones), [operaciones]);
  const responsables = useMemo(() => obtenerOpcionesResponsable(operaciones), [operaciones]);
  const filtradas = useMemo(() => filtrarOperaciones(operaciones, tab, filtros), [operaciones, tab, filtros]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<TabHistorial>[] = TABS.map((valor) => ({
    valor,
    etiqueta: tabsHistorial[valor],
    conteo: filtrarPorTab(operaciones, valor).length,
  }));

  const cambiarTab = (valor: TabHistorial) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab("todos");
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Supervisión" }, { etiqueta: "Historial de operaciones" }]}
        titulo="Historial de Operaciones"
        descripcion="Tickets de servicio y ventas directas en una sola lista, de la más reciente a la más antigua."
        acciones={
          <ActionButton
            variante="secundario"
            icono={<Download />}
            onPress={() => descargarCsv("historial-operaciones", columnasCsvHistorial, filtradas)}
            isDisabled={filtradas.length === 0}
          >
            Exportar listado
          </ActionButton>
        }
      />

      <KpisHistorial kpis={kpis} />

      <FilterTabs
        opciones={opcionesTab}
        valor={tab}
        onChange={cambiarTab}
        etiquetaAccesible="Filtrar operaciones por tipo"
      />

      <FiltrosHistorial
        filtros={filtros}
        responsables={responsables}
        onChange={cambiarFiltros}
        onLimpiar={limpiarFiltros}
      />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtradas.length}
            onChange={setPagina}
            sustantivo="operaciones"
          />
        }
      >
        <DataTable
          columnas={columnasHistorial}
          filas={paginar(filtradas, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(operacion) => `${operacion.tipo}-${operacion.uuid}`}
          etiquetaAccesible="Historial de operaciones"
          mensajeVacio={
            operaciones.length === 0
              ? "Aún no hay tickets ni ventas registrados."
              : "No hay operaciones que coincidan con los filtros."
          }
        />
      </TableCard>
    </>
  );
}
