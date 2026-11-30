"use client";

import { FilterBar, FilterSelect } from "@/components/ui/FilterBar";
import type { FiltrosCatalogo as Filtros, NivelStock } from "../types";
import { etiquetasNivel } from "../utils";

interface FiltrosCatalogoProps {
  filtros: Filtros;
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

const opcionesNivel = (Object.keys(etiquetasNivel) as NivelStock[]).map((valor) => ({
  valor,
  etiqueta: etiquetasNivel[valor].replace("Stock ", ""),
}));

export function FiltrosCatalogo({ filtros, onChange, onLimpiar }: FiltrosCatalogoProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por nombre, descripción o categoría"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Stock"
        opciones={opcionesNivel}
        valor={filtros.nivel}
        onChange={(valor) => onChange({ nivel: valor as NivelStock | "" })}
      />
    </FilterBar>
  );
}
