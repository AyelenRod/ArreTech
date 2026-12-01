import { BellRing, CircleCheck } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatearNumero } from "@/lib/format";
import type { AlertaStock } from "../types";
import { MAXIMO_ALERTAS, nivelesStock } from "../utils";

function TarjetaAlerta({ producto, nivel, faltante }: AlertaStock) {
  const { stockActual, stockMinimo, nombre, categoria, descripcion } = producto;

  return (
    <li className="rounded-lg bg-default-50 p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-snug text-default-900">{nombre}</h3>
        <StatusBadge
          etiqueta={nivel === "agotado" ? nivelesStock.agotado.etiqueta : `${formatearNumero(stockActual)} en existencia`}
          tono={nivelesStock[nivel].tono}
          conPunto={false}
        />
      </div>
      {(categoria || descripcion) && (
        <p className="mt-1.5 text-xs text-default-500">{[categoria, descripcion].filter(Boolean).join(" • ")}</p>
      )}
      <p className="mt-1 text-xs text-default-500">
        Mínimo en almacén: {formatearNumero(stockMinimo)} · Faltan {formatearNumero(faltante)}
      </p>
    </li>
  );
}

export function AlertasReabastecimiento({ alertas }: { alertas: AlertaStock[] }) {
  const visibles = alertas.slice(0, MAXIMO_ALERTAS);
  const restantes = alertas.length - visibles.length;

  return (
    <aside className="flex min-w-0 flex-col gap-3 rounded-xl border border-default-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="flex items-start gap-2 text-base font-semibold leading-snug text-default-900">
          <BellRing className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
          Alertas de Reabastecimiento
        </h2>
        {alertas.length > 0 && (
          <StatusBadge etiqueta={`${alertas.length} ${alertas.length === 1 ? "alerta" : "alertas"}`} tono="peligro" conPunto={false} />
        )}
      </div>
      <p className="text-xs leading-relaxed text-default-500">Productos con existencia por debajo del mínimo.</p>

      {alertas.length === 0 ? (
        <p className="flex items-center gap-2 rounded-lg bg-success-50 p-3 text-sm text-success-700">
          <CircleCheck className="size-4 shrink-0" aria-hidden />
          Todos los productos tienen existencias suficientes.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibles.map((alerta) => (
            <TarjetaAlerta key={alerta.producto.uuid} {...alerta} />
          ))}
        </ul>
      )}

      {restantes > 0 && (
        <Link href="/catalogo" className="text-sm font-semibold text-primary hover:underline">
          Ver {restantes} {restantes === 1 ? "producto más" : "productos más"} en el catálogo
        </Link>
      )}
    </aside>
  );
}
