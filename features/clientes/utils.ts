import type { DatosFormulario, ErroresFormulario } from "@/components/ui/FormOverlay";
import type { ColumnaCsv } from "@/lib/csv";
import type { Cliente, KpisClientes } from "./types";

export const TAMANO_PAGINA = 10;

const PATRON_CORREO = /^[^\s@]+@(?:[^\s@.]+\.)+[A-Za-z]{2,}$/;

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function ordenarClientes(clientes: Cliente[]): Cliente[] {
  return [...clientes].sort((a, b) => a.nombre.localeCompare(b.nombre, "es-MX"));
}

export function filtrarClientes(clientes: Cliente[], busqueda: string): Cliente[] {
  const termino = normalizar(busqueda.trim());
  return clientes.filter((cliente) =>
    normalizar(`${cliente.nombre} ${cliente.correo ?? ""} ${cliente.telefono ?? ""}`).includes(termino),
  );
}

export function calcularKpisClientes(clientes: Cliente[]): KpisClientes {
  return {
    total: clientes.length,
    conTelefono: clientes.filter((cliente) => cliente.telefono).length,
    conCorreo: clientes.filter((cliente) => cliente.correo).length,
  };
}

export function validarNuevoCliente({ telefono, correo }: DatosFormulario): ErroresFormulario {
  if (!telefono && !correo) {
    const mensaje = "Captura al menos un teléfono o un correo.";
    return { telefono: mensaje, correo: mensaje };
  }
  if (correo && !PATRON_CORREO.test(correo)) {
    return { correo: "Escribe un correo válido, por ejemplo nombre@dominio.mx." };
  }
  return {};
}

export const columnasCsvClientes: ColumnaCsv<Cliente>[] = [
  { encabezado: "Nombre", valor: (cliente) => cliente.nombre },
  { encabezado: "Teléfono", valor: (cliente) => cliente.telefono },
  { encabezado: "Correo", valor: (cliente) => cliente.correo },
];
