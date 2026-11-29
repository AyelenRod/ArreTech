"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { EstatusCliente, FiltrosClientes as Filtros, TipoCliente } from "../types";
import { opcionesEstatus, opcionesTipo } from "../utils";

interface FiltrosClientesProps {
  filtros: Filtros;
  ciudades: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosClientes({ filtros, ciudades, onChange, onLimpiar }: FiltrosClientesProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por nombre, correo, teléfono o RFC"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Tipo"
        opciones={opcionesTipo}
        valor={filtros.tipo}
        onChange={(valor) => onChange({ tipo: valor as TipoCliente | "" })}
      />
      <FilterSelect
        etiqueta="Ciudad"
        etiquetaTodos="Todas"
        opciones={ciudades}
        valor={filtros.ciudad}
        onChange={(ciudad) => onChange({ ciudad })}
      />
      <FilterSelect
        etiqueta="Estatus"
        opciones={opcionesEstatus}
        valor={filtros.estatus}
        onChange={(valor) => onChange({ estatus: valor as EstatusCliente | "" })}
      />
    </FilterBar>
  );
}
