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
import type { FiltrosUsuarios as Filtros, TabUsuarios, Usuario } from "../types";
import {
  calcularKpisUsuarios,
  columnasCsvUsuarios,
  FILTROS_INICIALES,
  filtrarPorTab,
  filtrarUsuarios,
  tabsUsuarios,
  TAMANO_PAGINA,
} from "../utils";
import { crearColumnasUsuarios } from "./columnasUsuarios";
import { FiltrosUsuarios } from "./FiltrosUsuarios";
import { KpisUsuarios } from "./KpisUsuarios";

interface UsuariosViewProps {
  usuarios: Usuario[];
  fechaCorte: string;
}

export function UsuariosView({ usuarios, fechaCorte }: UsuariosViewProps) {
  const [tab, setTab] = useState<TabUsuarios>("todos");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisUsuarios(usuarios), [usuarios]);
  const columnas = useMemo(() => crearColumnasUsuarios(fechaCorte), [fechaCorte]);
  const filtrados = useMemo(() => filtrarUsuarios(usuarios, tab, filtros), [usuarios, tab, filtros]);

  const opcionesTab: OpcionFiltro<TabUsuarios>[] = (Object.keys(tabsUsuarios) as TabUsuarios[]).map((valor) => ({
    valor,
    etiqueta: tabsUsuarios[valor].etiqueta,
    conteo: filtrarPorTab(usuarios, valor).length,
  }));

  const cambiarTab = (valor: TabUsuarios) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const reiniciarFiltros = (tabDestino: TabUsuarios) => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab(tabDestino);
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Administración" }, { etiqueta: "Usuarios y Roles" }]}
        titulo="Usuarios y Roles"
        descripcion="Usuarios del sistema, roles y permisos por módulo."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("usuarios", columnasCsvUsuarios, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            <ActionButton icono={<Plus />}>Nuevo Usuario</ActionButton>
          </>
        }
      />

      <KpisUsuarios kpis={kpis} />

      <FilterTabs
        opciones={opcionesTab}
        valor={tab}
        onChange={cambiarTab}
        etiquetaAccesible="Filtrar usuarios por rol"
      />

      <FiltrosUsuarios filtros={filtros} onChange={cambiarFiltros} onLimpiar={() => reiniciarFiltros("todos")} />

      <TableCard
        pie={
          <TablePagination
            pagina={pagina}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="usuarios"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtrados, pagina, TAMANO_PAGINA)}
          obtenerClave={(usuario) => usuario.uuid}
          etiquetaAccesible="Usuarios del sistema"
          mensajeVacio="No hay usuarios que coincidan con los filtros."
        />
      </TableCard>

      <ActionBanner
        icono={<Archive />}
        titulo={`${kpis.administradores} cuentas con acceso de administrador`}
        descripcion={`${kpis.administradores} usuarios tienen rol de administrador con acceso total al sistema. Revisa periódicamente quiénes tienen este rol y actualiza sus permisos.`}
        acciones={
          <>
            <ActionButton variante="secundario" icono={<RefreshCw />}>
              Revisar accesos
            </ActionButton>
            <ActionButton iconoFinal={<ArrowRight />} onPress={() => reiniciarFiltros("administradores")}>
              Ver administradores
            </ActionButton>
          </>
        }
      />
    </>
  );
}
