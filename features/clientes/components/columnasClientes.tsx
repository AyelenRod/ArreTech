import type { ColumnaTabla } from "@/components/ui/DataTable";
import type { Cliente } from "../types";

function CeldaContacto({ valor }: { valor: string | null }) {
  return valor ? <span className="break-all">{valor}</span> : <span className="text-default-400">Sin registrar</span>;
}

export const columnasClientes: ColumnaTabla<Cliente>[] = [
  {
    clave: "cliente",
    encabezado: "Cliente",
    className: "min-w-56",
    celda: (cliente) => <span className="font-semibold text-default-900">{cliente.nombre}</span>,
  },
  {
    clave: "telefono",
    encabezado: "Teléfono",
    sinSalto: true,
    celda: (cliente) => <CeldaContacto valor={cliente.telefono} />,
  },
  {
    clave: "correo",
    encabezado: "Correo",
    celda: (cliente) => <CeldaContacto valor={cliente.correo} />,
  },
];
