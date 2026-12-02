import { Button } from "@heroui/react";
import { Pencil } from "lucide-react";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearMoneda } from "@/lib/format";
import type { Producto } from "../types";
import { etiquetasNivel, formatearUnidades, obtenerNivelStock, tonosNivel } from "../utils";

const columnasBase: ColumnaTabla<Producto>[] = [
  {
    clave: "producto",
    encabezado: "Producto",
    className: "min-w-64",
    celda: (producto) => (
      <div className="flex items-start gap-2">
        <span
          className={cn("mt-1.5 size-2 shrink-0 rounded-full", clasesTonoPunto[tonosNivel[obtenerNivelStock(producto)]])}
          aria-hidden
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{producto.nombre}</span>
          {producto.descripcion && <span className="text-xs text-default-500">{producto.descripcion}</span>}
        </div>
      </div>
    ),
  },
  {
    clave: "categoria",
    encabezado: "Categoría",
    sinSalto: true,
    celda: (producto) =>
      producto.categoria ?? <span className="text-default-400">Sin categoría</span>,
  },
  {
    clave: "stock",
    encabezado: "Stock",
    sinSalto: true,
    celda: (producto) => (
      <div className="flex flex-col items-start gap-1">
        <span className="font-semibold tabular-nums text-default-900">{formatearUnidades(producto.stockActual)}</span>
        <StatusBadge
          etiqueta={`Mín. ${formatearUnidades(producto.stockMinimo)}`}
          tono={tonosNivel[obtenerNivelStock(producto)]}
          conPunto={false}
        />
      </div>
    ),
  },
  {
    clave: "precio",
    encabezado: "Precio / estado",
    sinSalto: true,
    celda: (producto) => {
      const nivel = obtenerNivelStock(producto);
      return (
        <div className="flex flex-col items-start gap-1">
          <span className="font-semibold tabular-nums text-default-900">{formatearMoneda(producto.precio)}</span>
          <StatusBadge etiqueta={etiquetasNivel[nivel]} tono={tonosNivel[nivel]} />
        </div>
      );
    },
  },
];

/** Sin `onEditar` (roles sin `productos.gestionar`) no se agrega la columna de acciones. */
export function crearColumnasProductos(onEditar?: (producto: Producto) => void): ColumnaTabla<Producto>[] {
  if (!onEditar) return columnasBase;
  return [
    ...columnasBase,
    {
      clave: "acciones",
      encabezado: "Editar",
      alineacion: "derecha",
      celda: (producto) => (
        <Button
          isIconOnly
          size="sm"
          variant="light"
          aria-label={`Editar ${producto.nombre}`}
          onPress={() => onEditar(producto)}
          className="text-default-500 hover:text-primary"
        >
          <Pencil className="size-4" aria-hidden />
        </Button>
      ),
    },
  ];
}
