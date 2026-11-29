"use client";

import { Chip } from "@heroui/react";
import { FilterBar, FilterSelect } from "@/components/ui/FilterBar";
import type { AccionAuditoria, FiltrosBitacora as Filtros, ModuloAuditoria, PeriodoAuditoria } from "../types";
import { opcionesAccion, opcionesModulo, opcionesPeriodo } from "../utils";

interface FiltrosBitacoraProps {
  filtros: Filtros;
  onChange: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function FiltrosBitacora({ filtros, onChange, onLimpiar }: FiltrosBitacoraProps) {
  return (
    <FilterBar
      busqueda={filtros.busqueda}
      onBusquedaChange={(busqueda) => onChange({ busqueda })}
      placeholder="Buscar por usuario, acción o módulo"
      onLimpiar={onLimpiar}
    >
      <FilterSelect
        etiqueta="Acción"
        etiquetaTodos="Todas"
        opciones={opcionesAccion}
        valor={filtros.accion}
        onChange={(valor) => onChange({ accion: valor as AccionAuditoria | "" })}
      />
      <FilterSelect
        etiqueta="Módulo"
        opciones={opcionesModulo}
        valor={filtros.modulo}
        onChange={(valor) => onChange({ modulo: valor as ModuloAuditoria | "" })}
      />
      <FilterSelect
        etiqueta="Fecha"
        etiquetaTodos="Todas"
        opciones={opcionesPeriodo}
        valor={filtros.periodo}
        onChange={(valor) => onChange({ periodo: valor as PeriodoAuditoria | "" })}
      />
      {filtros.soloCriticos && (
        <Chip color="primary" variant="flat" onClose={() => onChange({ soloCriticos: false })}>
          Solo críticos
        </Chip>
      )}
    </FilterBar>
  );
}
