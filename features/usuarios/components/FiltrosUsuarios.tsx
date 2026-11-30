"use client";

import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { EstadoUsuario, FiltrosUsuarios as Filtros } from "../types";
import { opcionesEstado } from "../utils";

interface FiltrosUsuariosProps {
  filtros: Filtros;
  opcionesRol: OpcionSelect[];
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosUsuarios({ filtros, opcionesRol, onChange, onLimpiar }: FiltrosUsuariosProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por nombre, correo, rol o número de empleado"
      onLimpiar={onLimpiar}
    >
      <FilterSelect etiqueta="Rol" opciones={opcionesRol} valor={filtros.rol} onChange={(rol) => onChange({ rol })} />
      <FilterSelect
        etiqueta="Estado"
        opciones={opcionesEstado}
        valor={filtros.estado}
        onChange={(valor) => onChange({ estado: valor as EstadoUsuario | "" })}
      />
    </FilterBar>
  );
}
