"use client";

import { Archive, ArrowRight, Download, Plus, RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { EventoAuditoria, FiltrosBitacora as Filtros, TabBitacora } from "../types";
import {
  calcularKpisBitacora,
  columnasCsvBitacora,
  FILTROS_INICIALES,
  filtrarEventos,
  tabsBitacora,
  TAMANO_PAGINA,
} from "../utils";
import { columnasBitacora } from "./columnasBitacora";
import { FiltrosBitacora } from "./FiltrosBitacora";
import { KpisBitacora } from "./KpisBitacora";

interface BitacoraViewProps {
  eventos: EventoAuditoria[];
  fechaCorte: string;
}

export function BitacoraView({ eventos, fechaCorte }: BitacoraViewProps) {
  const [tab, setTab] = useState<TabBitacora>("todos");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisBitacora(eventos, fechaCorte), [eventos, fechaCorte]);
  const filtrados = useMemo(
    () => filtrarEventos(eventos, tab, filtros, fechaCorte),
    [eventos, tab, filtros, fechaCorte],
  );

  const opcionesTab: OpcionFiltro<TabBitacora>[] = (Object.keys(tabsBitacora) as TabBitacora[]).map((valor) => ({
    valor,
    etiqueta: tabsBitacora[valor].etiqueta,
    conteo: eventos.filter(tabsBitacora[valor].incluye).length,
  }));

  const cambiarTab = (valor: TabBitacora) => {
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

  const verCriticosDeHoy = () => {
    setFiltros({ ...FILTROS_INICIALES, periodo: "hoy", soloCriticos: true });
    cambiarTab("todos");
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Administración" }, { etiqueta: "Bitácora de auditoría" }]}
        titulo="Bitácora de Auditoría"
        descripcion="Registro de acciones de usuarios sobre el inventario, tickets y catálogo."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("bitacora-auditoria", columnasCsvBitacora, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            <ActionButton icono={<Plus />}>Nuevo Registro</ActionButton>
          </>
        }
      />

      <KpisBitacora kpis={kpis} />

      <FilterTabs opciones={opcionesTab} valor={tab} onChange={cambiarTab} etiquetaAccesible="Filtrar eventos" />

      <FiltrosBitacora filtros={filtros} onChange={cambiarFiltros} onLimpiar={limpiarFiltros} />

      <TableCard
        pie={
          <TablePagination
            pagina={pagina}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="eventos"
          />
        }
      >
        <DataTable
          columnas={columnasBitacora}
          filas={paginar(filtrados, pagina, TAMANO_PAGINA)}
          obtenerClave={(evento) => evento.folio}
          etiquetaAccesible="Eventos de auditoría"
          mensajeVacio="No hay eventos que coincidan con los filtros."
        />
      </TableCard>

      <ActionBanner
        icono={<Archive />}
        titulo={`${kpis.criticosHoy} cambios críticos hoy`}
        descripcion={`${kpis.criticosHoy} cambios críticos se registraron hoy en inventario y permisos. Revisa los eventos marcados para confirmar que fueron autorizados.`}
        acciones={
          <>
            <ActionButton variante="secundario" icono={<RefreshCw />}>
              Revisar críticos
            </ActionButton>
            <ActionButton iconoFinal={<ArrowRight />} onPress={verCriticosDeHoy}>
              Ver eventos
            </ActionButton>
          </>
        }
      />
    </>
  );
}
