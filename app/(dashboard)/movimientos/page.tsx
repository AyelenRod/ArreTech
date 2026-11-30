import type { Metadata } from "next";
import { MovimientosView } from "@/features/inventario/components/MovimientosView";
import { obtenerMovimientos, obtenerProductosMovimiento } from "@/features/inventario/services/movimientos.service";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: "Movimientos de inventario",
};

export default async function MovimientosPage() {
  const [movimientos, productos, sesion] = await Promise.all([
    obtenerMovimientos(),
    obtenerProductosMovimiento(),
    obtenerSesion(),
  ]);
  return (
    <MovimientosView
      movimientosIniciales={movimientos}
      productosIniciales={productos}
      sesion={sesion}
    />
  );
}
