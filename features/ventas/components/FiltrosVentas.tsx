"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { FiltrosVentas as Filtros } from "../types";

interface FiltrosVentasProps {
  filtros: Filtros;
  vendedores: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosVentas({ filtros, vendedores, onChange, onLimpiar }: FiltrosVentasProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por referencia, cliente, producto o vendedor"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Vendedor"
        opciones={vendedores}
        valor={filtros.vendedor}
        onChange={(vendedor) => onChange({ vendedor })}
      />
    </FilterBar>
  );
}
