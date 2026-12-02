import type { Producto } from "@/features/inventario/types";

export type NivelStock = "suficiente" | "bajo" | "agotado";

export interface ResumenInventario {
  total: number;
  suficientes: number;
  bajos: number;
  agotados: number;
  cobertura: number;
}

export interface AlertaStock {
  producto: Producto;
  nivel: Exclude<NivelStock, "suficiente">;
  faltante: number;
}

export type TabTicketsActivos = "todos" | "recibidos" | "taller" | "espera" | "porEntregar";
