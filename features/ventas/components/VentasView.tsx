"use client";

import { CircleCheck, Download, Eye, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { TablePagination, paginar } from "@/components/ui/TablePagination";
import type { Cliente } from "@/features/clientes/types";
import type { Producto } from "@/features/inventario/types";
import { descargarCsv } from "@/lib/csv";
import { formatearMoneda } from "@/lib/format";
import type { FiltrosVentas as Filtros, TabVentas, Venta } from "../types";
import {
  FILTROS_VENTAS_INICIALES,
  TAMANO_PAGINA,
  calcularKpisVentas,
  columnasCsvVentas,
  contarPorTab,
  etiquetasTab,
  filtrarVentas,
  obtenerNombreCliente,
  obtenerReferencia,
  obtenerVendedores,
  ordenarVentas,
} from "../utils";
import { crearColumnasVentas } from "./columnasVentas";
import { DetalleVentaModal } from "./DetalleVentaModal";
import { FiltrosVentas } from "./FiltrosVentas";
import { KpisVentas } from "./KpisVentas";
import { NuevaVentaDrawer } from "./NuevaVentaDrawer";

interface VentasViewProps {
  ventasIniciales: Venta[];
  productosIniciales: Producto[] | null;
  clientes: Cliente[] | null;
}

const TABS: TabVentas[] = ["todas", "con_cliente", "anonimas"];

export function VentasView({ ventasIniciales, productosIniciales, clientes }: VentasViewProps) {
  const [ventas, setVentas] = useState(ventasIniciales);
  const [productos, setProductos] = useState(productosIniciales);
  const [tab, setTab] = useState<TabVentas>("todas");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VENTAS_INICIALES);
  const [pagina, setPagina] = useState(1);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [ventaDetalle, setVentaDetalle] = useState<Venta | null>(null);
  const [ultimaRegistrada, setUltimaRegistrada] = useState<Venta | null>(null);

  const kpis = useMemo(() => calcularKpisVentas(ventas), [ventas]);
  const conteos = useMemo(() => contarPorTab(ventas), [ventas]);
  const vendedores = useMemo(() => obtenerVendedores(ventas), [ventas]);
  const filtradas = useMemo(() => filtrarVentas(ventas, tab, filtros), [ventas, tab, filtros]);
  const columnas = useMemo(() => crearColumnasVentas(setVentaDetalle), []);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<TabVentas>[] = TABS.map((valor) => ({
    valor,
    etiqueta: etiquetasTab[valor],
    conteo: conteos[valor],
  }));

  const cambiarTab = (valor: TabVentas) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_VENTAS_INICIALES);
    cambiarTab("todas");
  };

  const agregarVenta = (venta: Venta) => {
    setVentas((actuales) => ordenarVentas([venta, ...actuales.filter((v) => v.uuid !== venta.uuid)]));
    setUltimaRegistrada(venta);
    limpiarFiltros();
  };

  const hayFiltros = tab !== "todas" || filtros.busqueda !== "" || filtros.vendedor !== "";

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Operación" }, { etiqueta: "Ventas directas" }]}
        titulo="Ventas directas"
        descripcion="Ventas de mostrador de piezas y productos, sin ticket de servicio."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("ventas-directas", columnasCsvVentas, filtradas)}
              isDisabled={filtradas.length === 0}
            >
              Exportar listado
            </ActionButton>
            <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
              Nueva venta
            </ActionButton>
          </>
        }
      />

      {ultimaRegistrada && (
        <ActionBanner
          tono="exito"
          icono={<CircleCheck />}
          titulo={`Venta ${obtenerReferencia(ultimaRegistrada.uuid)} registrada`}
          descripcion={`${obtenerNombreCliente(ultimaRegistrada)} · Total ${formatearMoneda(ultimaRegistrada.total)}`}
          acciones={
            <>
              <ActionButton variante="secundario" icono={<Eye />} onPress={() => setVentaDetalle(ultimaRegistrada)}>
                Ver detalle
              </ActionButton>
              <ActionButton variante="fantasma" onPress={() => setUltimaRegistrada(null)}>
                Ocultar
              </ActionButton>
            </>
          }
        />
      )}

      <KpisVentas kpis={kpis} />

      <FilterTabs opciones={opcionesTab} valor={tab} onChange={cambiarTab} etiquetaAccesible="Filtrar ventas por cliente" />

      <FiltrosVentas filtros={filtros} vendedores={vendedores} onChange={cambiarFiltros} onLimpiar={limpiarFiltros} />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtradas.length}
            onChange={setPagina}
            sustantivo="ventas"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtradas, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(venta) => venta.uuid}
          etiquetaAccesible="Listado de ventas directas"
          mensajeVacio={hayFiltros ? "No hay ventas que coincidan con los filtros." : "Aún no hay ventas registradas."}
        />
      </TableCard>

      <DetalleVentaModal venta={ventaDetalle} onCerrar={() => setVentaDetalle(null)} />

      <NuevaVentaDrawer
        abierto={formularioAbierto}
        onCerrar={() => setFormularioAbierto(false)}
        onRegistrada={agregarVenta}
        onProductosActualizados={setProductos}
        productos={productos}
        clientes={clientes}
      />
    </>
  );
}
