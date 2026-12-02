"use client";

import { Download } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { EventoBitacora, FiltrosBitacora as Filtros } from "../types";
import {
  calcularKpisBitacora,
  columnasCsvBitacora,
  entidadesBitacora,
  FILTROS_INICIALES,
  filtrarEventos,
  filtrarPorEntidad,
  obtenerOpcionesAccion,
  obtenerOpcionesUsuario,
  TAB_TODOS,
  TAMANO_PAGINA,
} from "../utils";
import { columnasBitacora } from "./columnasBitacora";
import { FiltrosBitacora } from "./FiltrosBitacora";
import { KpisBitacora } from "./KpisBitacora";

export function BitacoraView({ eventos }: { eventos: EventoBitacora[] }) {
  const [tab, setTab] = useState(TAB_TODOS);
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisBitacora(eventos), [eventos]);
  const opcionesUsuario = useMemo(() => obtenerOpcionesUsuario(eventos), [eventos]);
  const opcionesAccion = useMemo(() => obtenerOpcionesAccion(eventos), [eventos]);
  const filtrados = useMemo(() => filtrarEventos(eventos, tab, filtros), [eventos, tab, filtros]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<string>[] = [
    { valor: TAB_TODOS, etiqueta: "Todos" },
    ...Object.entries(entidadesBitacora).map(([valor, { plural }]) => ({ valor, etiqueta: plural })),
  ].map((opcion) => ({ ...opcion, conteo: filtrarPorEntidad(eventos, opcion.valor).length }));

  const cambiarTab = (valor: string) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab(TAB_TODOS);
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Administración" }, { etiqueta: "Bitácora de auditoría" }]}
        titulo="Bitácora de Auditoría"
        descripcion="Registro de los cambios hechos en usuarios, productos, tickets, ventas y movimientos de inventario."
        acciones={
          <ActionButton
            variante="secundario"
            icono={<Download />}
            onPress={() => descargarCsv("bitacora-auditoria", columnasCsvBitacora, filtrados)}
            isDisabled={filtrados.length === 0}
          >
            Exportar listado
          </ActionButton>
        }
      />

      <KpisBitacora kpis={kpis} />

      <FilterTabs
        opciones={opcionesTab}
        valor={tab}
        onChange={cambiarTab}
        etiquetaAccesible="Filtrar eventos por entidad"
      />

      <FiltrosBitacora
        filtros={filtros}
        opcionesUsuario={opcionesUsuario}
        opcionesAccion={opcionesAccion}
        onChange={cambiarFiltros}
        onLimpiar={limpiarFiltros}
      />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="eventos"
          />
        }
      >
        <DataTable
          columnas={columnasBitacora}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(evento) => evento.uuid}
          etiquetaAccesible="Eventos de auditoría"
          mensajeVacio={
            eventos.length === 0 ? "Aún no hay eventos registrados." : "No hay eventos que coincidan con los filtros."
          }
        />
      </TableCard>
    </>
  );
}
