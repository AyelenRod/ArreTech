"use client";

import { ArrowRight, Download, Plus, TriangleAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { TablePagination, paginar } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { FiltrosCatalogo as Filtros, NivelStock, Producto } from "../types";
import {
  FILTROS_CATALOGO_INICIALES,
  TAB_TODOS,
  TAMANO_PAGINA,
  calcularKpisCatalogo,
  columnasCsvProductos,
  filtrarPorCategoria,
  filtrarProductos,
  obtenerCategorias,
  ordenarProductos,
} from "../utils";
import { crearColumnasProductos } from "./columnasProductos";
import { EditarProductoDrawer } from "./EditarProductoDrawer";
import { FiltrosCatalogo } from "./FiltrosCatalogo";
import { KpisCatalogo } from "./KpisCatalogo";
import { NuevoProductoDrawer } from "./NuevoProductoDrawer";

function plural(cantidad: number, singular: string, plural: string): string {
  return `${cantidad} ${cantidad === 1 ? singular : plural}`;
}

interface CatalogoViewProps {
  productosIniciales: Producto[];
  /** `productos.gestionar`: solo Administrador da de alta y edita. */
  puedeGestionar: boolean;
}

export function CatalogoView({ productosIniciales, puedeGestionar }: CatalogoViewProps) {
  const [productos, setProductos] = useState(productosIniciales);
  const [tab, setTab] = useState(TAB_TODOS);
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_CATALOGO_INICIALES);
  const [pagina, setPagina] = useState(1);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Producto | null>(null);
  const [edicionAbierta, setEdicionAbierta] = useState(false);

  const kpis = useMemo(() => calcularKpisCatalogo(productos), [productos]);
  const categorias = useMemo(() => obtenerCategorias(productos), [productos]);
  const filtrados = useMemo(() => filtrarProductos(productos, tab, filtros), [productos, tab, filtros]);
  const columnas = useMemo(
    () =>
      crearColumnasProductos(
        puedeGestionar
          ? (producto) => {
              setEnEdicion(producto);
              setEdicionAbierta(true);
            }
          : undefined,
      ),
    [puedeGestionar],
  );
  const porReabastecer = kpis.agotado + kpis.bajo;

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<string>[] = [TAB_TODOS, ...categorias].map((valor) => ({
    valor,
    etiqueta: valor === TAB_TODOS ? "Todos" : valor,
    conteo: filtrarPorCategoria(productos, valor).length,
  }));

  const cambiarTab = (valor: string) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_CATALOGO_INICIALES);
    cambiarTab(TAB_TODOS);
  };

  const verNivel = (nivel: NivelStock) => {
    setFiltros({ ...FILTROS_CATALOGO_INICIALES, nivel });
    cambiarTab(TAB_TODOS);
  };

  const agregarProducto = (producto: Producto) => {
    setProductos((actuales) => ordenarProductos([...actuales, producto]));
  };

  const reemplazarProducto = (producto: Producto) => {
    setProductos((actuales) => ordenarProductos(actuales.map((p) => (p.uuid === producto.uuid ? producto : p))));
    setEnEdicion((actual) => (actual?.uuid === producto.uuid ? producto : actual));
  };

  return (
    <>
      <PageHeader
        titulo="Catálogo de Productos"
        descripcion="Inventario de refacciones, equipos y consumibles para ventas y reparación."
        migas={[{ etiqueta: "Operación" }, { etiqueta: "Catálogo de productos" }]}
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("catalogo-productos", columnasCsvProductos, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            {puedeGestionar && (
              <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
                Nuevo Producto
              </ActionButton>
            )}
          </>
        }
      />

      <KpisCatalogo kpis={kpis} />

      <FilterTabs opciones={opcionesTab} valor={tab} onChange={cambiarTab} etiquetaAccesible="Filtrar por categoría" />

      <FiltrosCatalogo filtros={filtros} onChange={cambiarFiltros} onLimpiar={limpiarFiltros} />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="productos"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(producto) => producto.uuid}
          etiquetaAccesible="Catálogo de productos"
          mensajeVacio="No hay productos que coincidan con los filtros."
        />
      </TableCard>

      {porReabastecer > 0 && (
        <ActionBanner
          tono={kpis.agotado > 0 ? "peligro" : "advertencia"}
          icono={<TriangleAlert />}
          titulo={plural(porReabastecer, "producto por reabastecer", "productos por reabastecer")}
          descripcion={`${plural(kpis.agotado, "agotado", "agotados")} (sin existencias) y ${kpis.bajo} con stock bajo (por debajo de su mínimo). Revisa los niveles para reabastecer a tiempo.`}
          acciones={
            <>
              {kpis.agotado > 0 && (
                <ActionButton variante="peligro" iconoFinal={<ArrowRight />} onPress={() => verNivel("agotado")}>
                  Ver agotados
                </ActionButton>
              )}
              {kpis.bajo > 0 && (
                <ActionButton variante="secundario" iconoFinal={<ArrowRight />} onPress={() => verNivel("bajo")}>
                  Ver stock bajo
                </ActionButton>
              )}
            </>
          }
        />
      )}

      {puedeGestionar && (
        <>
          <NuevoProductoDrawer
            abierto={formularioAbierto}
            onCerrar={() => setFormularioAbierto(false)}
            onCreado={agregarProducto}
          />
          <EditarProductoDrawer
            producto={enEdicion}
            abierto={edicionAbierta}
            onCerrar={() => setEdicionAbierta(false)}
            onEditado={reemplazarProducto}
          />
        </>
      )}
    </>
  );
}
