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
import { columnasClientes } from "./columnasClientes";
import { KpisClientes } from "./KpisClientes";
import { NuevoClienteDrawer } from "./NuevoClienteDrawer";

export function ClientesView({ clientesIniciales }: { clientesIniciales: Cliente[] }) {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  const kpis = useMemo(() => calcularKpisClientes(clientes), [clientes]);
  const filtrados = useMemo(() => filtrarClientes(clientes, busqueda), [clientes, busqueda]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const buscar = (valor: string) => {
    setBusqueda(valor);
    setPagina(1);
  };

  const agregarCliente = (cliente: Cliente) => {
    setClientes((actuales) => ordenarClientes([...actuales, cliente]));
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
            <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
              Nuevo Cliente
            </ActionButton>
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
          columnas={columnasClientes}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(cliente) => cliente.uuid}
          etiquetaAccesible="Listado de clientes"
          mensajeVacio={busqueda ? "No hay clientes que coincidan con la búsqueda." : "Aún no hay clientes registrados."}
        />
      </TableCard>

      <NuevoClienteDrawer
        abierto={formularioAbierto}
        onCerrar={() => setFormularioAbierto(false)}
        onCreado={agregarCliente}
      />
    </>
  );
}
