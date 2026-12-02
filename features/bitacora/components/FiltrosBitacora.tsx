"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { FiltrosBitacora as Filtros } from "../types";

interface FiltrosBitacoraProps {
  filtros: Filtros;
  opcionesUsuario: OpcionSelect[];
  opcionesAccion: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosBitacora({ filtros, opcionesUsuario, opcionesAccion, onChange, onLimpiar }: FiltrosBitacoraProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por usuario o detalle"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Usuario"
        opciones={opcionesUsuario}
        valor={filtros.usuario}
        onChange={(usuario) => onChange({ usuario })}
      />
      <FilterSelect
        etiqueta="Acción"
        etiquetaTodos="Todas"
        opciones={opcionesAccion}
        valor={filtros.accion}
        onChange={(accion) => onChange({ accion })}
      />
    </FilterBar>
  );
}
