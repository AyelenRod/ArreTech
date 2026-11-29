import { Activity, Archive } from "lucide-react";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFecha, formatearNumero } from "@/lib/format";
import type { ClienteListado, EstatusCliente } from "../types";
import { etiquetasEstatus, etiquetasTipo, obtenerAnio, obtenerEstatus, obtenerFolio } from "../utils";

const iconosEstatus: Record<EstatusCliente, typeof Activity> = {
  activo: Activity,
  inactivo: Archive,
};

function InsigniaEstatus({ estatus }: { estatus: EstatusCliente }) {
  const Icono = iconosEstatus[estatus];

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">
      <Icono className="size-3 shrink-0" aria-hidden />
      {etiquetasEstatus[estatus]}
    </span>
  );
}

export const columnasClientes: ColumnaTabla<ClienteListado>[] = [
  {
    clave: "cliente",
    encabezado: "Cliente",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[etiquetasTipo[cliente.tipo].tono])}
            aria-hidden
          />
          <span className="font-semibold text-primary-700">{obtenerFolio(cliente.id)}</span>
        </span>
        <span className="pl-4 text-xs text-default-500">Cliente desde {obtenerAnio(cliente.createdAt)}</span>
      </div>
    ),
  },
  {
    clave: "contacto",
    encabezado: "Contacto",
    className: "min-w-56",
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{cliente.nombre}</span>
        {cliente.correo && <span className="break-all text-xs text-default-500">{cliente.correo}</span>}
        {cliente.telefono && (
          <span className="whitespace-nowrap text-xs text-default-500">{cliente.telefono}</span>
        )}
      </div>
    ),
  },
  {
    clave: "tipo",
    encabezado: "Tipo",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium text-default-900">{etiquetasTipo[cliente.tipo].tipo}</span>
        <span className="text-xs text-default-500">{etiquetasTipo[cliente.tipo].regimen}</span>
      </div>
    ),
  },
  {
    clave: "tickets",
    encabezado: "Tickets",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col items-start gap-1.5">
        <span className="font-medium text-default-900">
          {formatearNumero(cliente.totalTickets)} {cliente.totalTickets === 1 ? "ticket" : "tickets"}
        </span>
        <InsigniaEstatus estatus={obtenerEstatus(cliente)} />
      </div>
    ),
  },
  {
    clave: "ultimo-servicio",
    encabezado: "Último servicio",
    sinSalto: true,
    celda: (cliente) =>
      cliente.ultimoServicio ? (
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-default-900">{formatearFecha(cliente.ultimoServicio.fecha)}</span>
          <span className="text-xs text-default-500">Atendió: {cliente.ultimoServicio.atendio}</span>
        </div>
      ) : (
        <span className="text-default-400">Sin servicios</span>
      ),
  },
];
