import { Button } from "@heroui/react";
import { Pencil } from "lucide-react";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import type { Cliente } from "../types";

function CeldaContacto({ valor }: { valor: string | null }) {
  return valor ? <span className="break-all">{valor}</span> : <span className="text-default-400">Sin registrar</span>;
}

const columnasBase: ColumnaTabla<Cliente>[] = [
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

/** Sin `onEditar` (roles sin `clientes.gestionar`) no se agrega la columna de edición. */
export function crearColumnasClientes(onEditar?: (cliente: Cliente) => void): ColumnaTabla<Cliente>[] {
  if (!onEditar) return columnasBase;
  return [
    ...columnasBase,
    {
      clave: "editar",
      encabezado: "Editar",
      alineacion: "derecha",
      celda: (cliente) => (
        <Button
          isIconOnly
          size="sm"
          variant="light"
          aria-label={`Editar ${cliente.nombre}`}
          onPress={() => onEditar(cliente)}
          className="text-default-500 hover:text-primary"
        >
          <Pencil className="size-4" aria-hidden />
        </Button>
      ),
    },
  ];
}
