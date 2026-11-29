import { Activity, Archive } from "lucide-react";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFecha } from "@/lib/format";
import type { Cliente, EstatusCliente } from "../types";
import { etiquetasEstatus, obtenerFolioCliente, tiposCliente } from "../utils";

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

export const columnasClientes: ColumnaTabla<Cliente>[] = [
  {
    clave: "cliente",
    encabezado: "Cliente",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[tiposCliente[cliente.tipo].tono])}
            aria-hidden
          />
          <span className="font-semibold text-primary-700">{obtenerFolioCliente(cliente)}</span>
        </span>
        <span className="pl-4 text-xs text-default-500">Cliente desde {cliente.fechaAlta.slice(0, 4)}</span>
      </div>
    ),
  },
  {
    clave: "contacto",
    encabezado: "Contacto",
    className: "min-w-52",
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{cliente.nombre}</span>
        <span className="break-all text-xs text-default-500">{cliente.correo}</span>
        <span className="whitespace-nowrap text-xs text-default-500">{cliente.telefono}</span>
      </div>
    ),
  },
  {
    clave: "tipo",
    encabezado: "Tipo",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-default-900">{tiposCliente[cliente.tipo].etiqueta}</span>
        <span className="text-default-600">{tiposCliente[cliente.tipo].regimen}</span>
      </div>
    ),
  },
  {
    clave: "tickets",
    encabezado: "Tickets",
    sinSalto: true,
    celda: (cliente) => (
      <div className="flex flex-col items-start gap-1.5">
        <span className="text-default-900">
          {cliente.totalTickets} {cliente.totalTickets === 1 ? "ticket" : "tickets"}
        </span>
        <InsigniaEstatus estatus={cliente.estatus} />
      </div>
    ),
  },
  {
    clave: "ultimaCompra",
    encabezado: "Última compra / Vendedor",
    sinSalto: true,
    celda: ({ ultimaCompra }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium text-default-900">{formatearFecha(ultimaCompra.fecha)}</span>
        <span className="text-xs text-default-500">
          {ultimaCompra.vendedor} · {ultimaCompra.area}
        </span>
      </div>
    ),
  },
];
