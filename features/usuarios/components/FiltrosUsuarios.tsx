"use client";

import { FilterBar, FilterSelect } from "@/components/ui/FilterBar";
import type { RolSistema } from "@/lib/mock-session";
import type { EstatusUsuario, FiltrosUsuarios as Filtros, ModuloSistema } from "../types";
import { opcionesEstatus, opcionesModulo, opcionesRol } from "../utils";

interface FiltrosUsuariosProps {
  filtros: Filtros;
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosUsuarios({ filtros, onChange, onLimpiar }: FiltrosUsuariosProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por nombre, correo, rol o usuario"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Rol"
        opciones={opcionesRol}
        valor={filtros.rol}
        onChange={(valor) => onChange({ rol: valor as RolSistema | "" })}
      />
      <FilterSelect
        etiqueta="Estatus"
        opciones={opcionesEstatus}
        valor={filtros.estatus}
        onChange={(valor) => onChange({ estatus: valor as EstatusUsuario | "" })}
      />
      <FilterSelect
        etiqueta="Módulo"
        opciones={opcionesModulo}
        valor={filtros.modulo}
        onChange={(valor) => onChange({ modulo: valor as ModuloSistema | "" })}
      />
    </FilterBar>
  );
}
