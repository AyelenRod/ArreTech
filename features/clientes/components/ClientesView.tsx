"use client";

import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import type { Cliente } from "../types";
import {
  calcularKpisClientes,
  columnasCsvClientes,
  filtrarClientes,
  ordenarClientes,
  TAMANO_PAGINA,
} from "../utils";
import { crearColumnasClientes } from "./columnasClientes";
import { EditarClienteDrawer } from "./EditarClienteDrawer";
import { KpisClientes } from "./KpisClientes";
import { NuevoClienteDrawer } from "./NuevoClienteDrawer";

interface ClientesViewProps {
  clientesIniciales: Cliente[];
  /** `clientes.gestionar`: Administrador y Ventas/Caja dan de alta y editan; Técnicos solo consultan. */
  puedeGestionar: boolean;
}

export function ClientesView({ clientesIniciales, puedeGestionar }: ClientesViewProps) {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Cliente | null>(null);
  const [edicionAbierta, setEdicionAbierta] = useState(false);

  const kpis = useMemo(() => calcularKpisClientes(clientes), [clientes]);
  const filtrados = useMemo(() => filtrarClientes(clientes, busqueda), [clientes, busqueda]);
  const columnas = useMemo(
    () =>
      crearColumnasClientes(
        puedeGestionar
          ? (cliente) => {
              setEnEdicion(cliente);
              setEdicionAbierta(true);
            }
          : undefined,
      ),
    [puedeGestionar],
  );

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const buscar = (valor: string) => {
    setBusqueda(valor);
    setPagina(1);
  };

  const agregarCliente = (cliente: Cliente) => {
    setClientes((actuales) => ordenarClientes([...actuales, cliente]));
  };

  const reemplazarCliente = (cliente: Cliente) => {
    setClientes((actuales) => ordenarClientes(actuales.map((c) => (c.uuid === cliente.uuid ? cliente : c))));
    setEnEdicion((actual) => (actual?.uuid === cliente.uuid ? cliente : actual));
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Operación" }, { etiqueta: "Clientes" }]}
        titulo="Clientes"
        descripcion="Clientes registrados y sus datos de contacto."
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
            {puedeGestionar && (
              <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
                Nuevo Cliente
              </ActionButton>
            )}
          </>
        }
      />

      <KpisClientes kpis={kpis} />

      <FilterBar
        busqueda={busqueda}
        onBusquedaChange={buscar}
        placeholder="Buscar por nombre, correo o teléfono"
        onLimpiar={() => buscar("")}
      />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="clientes"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(cliente) => cliente.uuid}
          etiquetaAccesible="Listado de clientes"
          mensajeVacio={busqueda ? "No hay clientes que coincidan con la búsqueda." : "Aún no hay clientes registrados."}
        />
      </TableCard>

      {puedeGestionar && (
        <>
          <NuevoClienteDrawer
            abierto={formularioAbierto}
            onCerrar={() => setFormularioAbierto(false)}
            onCreado={agregarCliente}
          />
          <EditarClienteDrawer
            cliente={enEdicion}
            abierto={edicionAbierta}
            onCerrar={() => setEdicionAbierta(false)}
            onActualizado={reemplazarCliente}
          />
        </>
      )}
    </>
  );
}
