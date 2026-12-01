"use client";

import { Switch } from "@heroui/react";
import { FilterBar, FilterSelect, type OpcionSelect } from "@/components/ui/FilterBar";
import type { FiltrosTickets as Filtros } from "../types";

interface FiltrosTicketsProps {
  filtros: Filtros;
  responsables: OpcionSelect[];
  tiposEquipo: OpcionSelect[];
  mostrarSoloMios: boolean;
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosTickets({
  filtros,
  responsables,
  tiposEquipo,
  mostrarSoloMios,
  onChange,
  onLimpiar,
}: FiltrosTicketsProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por referencia, cliente, equipo o número de serie"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Responsable"
        opciones={responsables}
        valor={filtros.responsable}
        onChange={(responsable) => onChange({ responsable })}
      />
      <FilterSelect
        etiqueta="Equipo"
        opciones={tiposEquipo}
        valor={filtros.tipoEquipo}
        onChange={(tipoEquipo) => onChange({ tipoEquipo })}
      />
      {mostrarSoloMios && (
        <Switch size="sm" isSelected={filtros.soloMios} onValueChange={(soloMios) => onChange({ soloMios })}>
          <span className="text-sm">Solo mis tickets</span>
        </Switch>
      )}
    </FilterBar>
  );
}
