"use client";

import { Archive, ArrowRight, Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { FiltrosUsuarios as Filtros, Rol, Usuario } from "../types";
import {
  calcularKpisUsuarios,
  columnasCsvUsuarios,
  FILTROS_INICIALES,
  filtrarPorRol,
  filtrarUsuarios,
  ROL_ADMINISTRADOR,
  TAB_TODOS,
  TAMANO_PAGINA,
} from "../utils";
import { crearColumnasUsuarios } from "./columnasUsuarios";
import { FiltrosUsuarios } from "./FiltrosUsuarios";
import { KpisUsuarios } from "./KpisUsuarios";

interface UsuariosViewProps {
  usuarios: Usuario[];
  roles: Rol[];
}

export function UsuariosView({ usuarios, roles }: UsuariosViewProps) {
  const [tab, setTab] = useState(TAB_TODOS);
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);

  const kpis = useMemo(() => calcularKpisUsuarios(usuarios), [usuarios]);
  const columnas = useMemo(() => crearColumnasUsuarios(roles), [roles]);
  const filtrados = useMemo(() => filtrarUsuarios(usuarios, tab, filtros), [usuarios, tab, filtros]);
  const opcionesRol = roles.map(({ nombre }) => ({ valor: nombre, etiqueta: nombre }));

  const opcionesTab: OpcionFiltro<string>[] = [{ valor: TAB_TODOS, etiqueta: "Todos" }, ...opcionesRol].map(
    (opcion) => ({ ...opcion, conteo: filtrarPorRol(usuarios, opcion.valor).length }),
  );

  const cambiarTab = (valor: string) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const reiniciarFiltros = (tabDestino: string) => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab(tabDestino);
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Administración" }, { etiqueta: "Usuarios y Roles" }]}
        titulo="Usuarios y Roles"
        descripcion="Usuarios del sistema y sus roles."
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

      <FiltrosUsuarios
        filtros={filtros}
        opcionesRol={opcionesRol}
        onChange={cambiarFiltros}
        onLimpiar={() => reiniciarFiltros(TAB_TODOS)}
      />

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
        titulo={`${kpis.administradores} ${kpis.administradores === 1 ? "cuenta con" : "cuentas con"} acceso de administrador`}
        descripcion="Revisa periódicamente quiénes tienen este rol."
        acciones={
          <ActionButton iconoFinal={<ArrowRight />} onPress={() => reiniciarFiltros(ROL_ADMINISTRADOR)}>
            Ver administradores
          </ActionButton>
        }
      />
    </>
  );
}
