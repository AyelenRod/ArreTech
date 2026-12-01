"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { EstadoTicket } from "@/features/tickets/types";
import type { FiltrosHistorial as Filtros } from "../types";
import { opcionesEstado } from "../utils";

interface FiltrosHistorialProps {
  filtros: Filtros;
  responsables: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosHistorial({ filtros, responsables, onChange, onLimpiar }: FiltrosHistorialProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por referencia, cliente o responsable"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Responsable"
        opciones={responsables}
        valor={filtros.responsable}
        onChange={(responsable) => onChange({ responsable })}
      />
      <FilterSelect
        etiqueta="Estado"
        opciones={opcionesEstado}
        valor={filtros.estado}
        onChange={(valor) => onChange({ estado: valor as EstadoTicket | "" })}
      />
    </FilterBar>
  );
}
