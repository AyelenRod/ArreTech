import { Eye } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { formatearFechaHora, formatearMoneda } from "@/lib/format";
import type { Venta } from "../types";
import { obtenerNombreCliente, obtenerReferencia, resumirProductos } from "../utils";

export function crearColumnasVentas(onVerDetalle: (venta: Venta) => void): ColumnaTabla<Venta>[] {
  return [
    {
      clave: "venta",
      encabezado: "Venta",
      sinSalto: true,
      celda: (venta) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-mono font-semibold text-default-900">{obtenerReferencia(venta.uuid)}</span>
          <span className="text-xs text-default-500">{formatearFechaHora(venta.fechaCreacion)}</span>
        </div>
      ),
    },
    {
      clave: "cliente",
      encabezado: "Cliente",
      className: "min-w-44",
      celda: (venta) =>
        venta.clienteNombre ? (
          <span className="font-medium text-default-900">{venta.clienteNombre}</span>
        ) : (
          <span className="text-default-500">{obtenerNombreCliente(venta)}</span>
        ),
    },
    {
      clave: "productos",
      encabezado: "Productos",
      className: "min-w-52",
      celda: (venta) => {
        const { primero, restantes } = resumirProductos(venta);
        return (
          <div className="flex flex-col gap-0.5">
            <span className="text-default-900">{primero}</span>
            {restantes > 0 && <span className="text-xs text-default-500">+{restantes} más</span>}
          </div>
        );
      },
    },
    {
      clave: "vendedor",
      encabezado: "Vendedor",
      className: "min-w-36",
      celda: (venta) => venta.usuarioNombre,
    },
    {
      clave: "total",
      encabezado: "Total",
      alineacion: "derecha",
      sinSalto: true,
      celda: (venta) => <span className="font-semibold tabular-nums text-default-900">{formatearMoneda(venta.total)}</span>,
    },
    {
      clave: "acciones",
      encabezado: "",
      alineacion: "derecha",
      sinSalto: true,
      celda: (venta) => (
        <ActionButton
          variante="fantasma"
          soloIcono
          icono={<Eye />}
          aria-label={`Ver detalle de ${obtenerReferencia(venta.uuid)}`}
          onPress={() => onVerDetalle(venta)}
        />
      ),
    },
  ];
}
