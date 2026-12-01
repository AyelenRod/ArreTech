"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { FiltrosMovimientos as Filtros } from "../types";

interface FiltrosMovimientosProps {
  filtros: Filtros;
  productos: OpcionSelect[];
  usuarios: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosMovimientos({ filtros, productos, usuarios, onChange, onLimpiar }: FiltrosMovimientosProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por producto, referencia o usuario"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Producto"
        opciones={productos}
        valor={filtros.producto}
        onChange={(producto) => onChange({ producto })}
      />
      <FilterSelect
        etiqueta="Registró"
        opciones={usuarios}
        valor={filtros.usuario}
        onChange={(usuario) => onChange({ usuario })}
      />
    </FilterBar>
  );
}
