"use client";

import { Archive, ArrowRight, ArrowUpDown, Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { Cliente, FiltrosClientes as Filtros, TabClientes } from "../types";
import {
  calcularKpisClientes,
  columnasCsvClientes,
  FILTROS_INICIALES,
  filtrarClientes,
  obtenerOpcionesCiudad,
  tabsClientes,
  TAMANO_PAGINA,
} from "../utils";
import { columnasClientes } from "./columnasClientes";
import { FiltrosClientes } from "./FiltrosClientes";
import { KpisClientes } from "./KpisClientes";

interface ClientesViewProps {
  clientes: Cliente[];
  fechaCorte: string;
}

export function ClientesView({ clientes, fechaCorte }: ClientesViewProps) {
  const [tab, setTab] = useState<TabClientes>("todos");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisClientes(clientes, fechaCorte), [clientes, fechaCorte]);
  const ciudades = useMemo(() => obtenerOpcionesCiudad(clientes), [clientes]);
  const filtrados = useMemo(
    () => filtrarClientes(clientes, tab, filtros, fechaCorte),
    [clientes, tab, filtros, fechaCorte],
  );

  const opcionesTab: OpcionFiltro<TabClientes>[] = (Object.keys(tabsClientes) as TabClientes[]).map((valor) => ({
    valor,
    etiqueta: tabsClientes[valor].etiqueta,
    conteo: clientes.filter(tabsClientes[valor].incluye).length,
  }));

  const cambiarTab = (valor: TabClientes) => {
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

  const verNuevos = () => {
    setFiltros({ ...FILTROS_INICIALES, soloNuevos: true });
    cambiarTab("todos");
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Operación" }, { etiqueta: "Clientes" }]}
        titulo="Clientes"
        descripcion="Clientes registrados, historial de compras y tickets de servicio."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("clientes", columnasCsvClientes, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            <ActionButton icono={<Plus />}>Nuevo Cliente</ActionButton>
          </>
        }
      />

      <KpisClientes kpis={kpis} />

      <FilterTabs opciones={opcionesTab} valor={tab} onChange={cambiarTab} etiquetaAccesible="Filtrar clientes" />

      <FiltrosClientes filtros={filtros} ciudades={ciudades} onChange={cambiarFiltros} onLimpiar={limpiarFiltros} />

      <TableCard
        pie={
          <TablePagination
            pagina={pagina}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="clientes"
          />
        }
      >
        <DataTable
          columnas={columnasClientes}
          filas={paginar(filtrados, pagina, TAMANO_PAGINA)}
          obtenerClave={(cliente) => String(cliente.id)}
          etiquetaAccesible="Clientes"
          mensajeVacio="No hay clientes que coincidan con los filtros."
        />
      </TableCard>

      <ActionBanner
        icono={<Archive />}
        titulo={`${kpis.nuevosDelMes} clientes nuevos este mes`}
        descripcion={`${kpis.nuevosDelMes} clientes se registraron este mes, ${kpis.nuevosConTickets} con tickets activos. Revisa sus datos de contacto y actualiza la información de facturación.`}
        acciones={
          <>
            <ActionButton variante="secundario" icono={<ArrowUpDown />}>
              Importar clientes
            </ActionButton>
            <ActionButton iconoFinal={<ArrowRight />} onPress={verNuevos}>
              Ver nuevos
            </ActionButton>
          </>
        }
      />
    </>
  );
}
