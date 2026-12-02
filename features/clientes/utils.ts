import type { DatosFormulario, ErroresFormulario } from "@/components/ui/FormOverlay";
import type { ColumnaCsv } from "@/lib/csv";
import type { CambiosCliente, Cliente, KpisClientes, NuevoCliente } from "./types";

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

/** Guía §8: el cliente debe quedar con teléfono o correo, también después de editarlo. */
export function validarCliente({ telefono, correo }: DatosFormulario): ErroresFormulario {
  if (!telefono && !correo) {
    const mensaje = "Deja al menos un teléfono o un correo para poder contactar al cliente.";
    return { telefono: mensaje, correo: mensaje };
  }
  if (correo && !PATRON_CORREO.test(correo)) {
    return { correo: "Escribe un correo válido, por ejemplo nombre@dominio.mx." };
  }
  return {};
}

export function leerCamposCliente(datos: DatosFormulario): NuevoCliente {
  return { nombre: datos.nombre, telefono: datos.telefono || null, correo: datos.correo || null };
}

const recortado = (valor: string | null) => valor?.trim() || null;

/** El formulario recorta lo escrito; se compara contra el original recortado para no enviar cambios fantasma. */
export function calcularCambiosCliente(original: Cliente, editado: NuevoCliente): CambiosCliente {
  const cambios: CambiosCliente = {};
  if (editado.nombre !== original.nombre.trim()) cambios.nombre = editado.nombre;
  if (editado.telefono !== recortado(original.telefono)) cambios.telefono = editado.telefono;
  if (editado.correo !== recortado(original.correo)) cambios.correo = editado.correo;
  return cambios;
}

const CAMPOS_CONTACTO = ["telefono", "correo"] as const;
export type CampoContacto = (typeof CAMPOS_CONTACTO)[number];

export const etiquetasCampoContacto: Record<CampoContacto, string> = {
  telefono: "el teléfono",
  correo: "el correo",
};

/** El backend ignora `null` en el PATCH y responde 200: detecta los campos que se pidió vaciar y siguen con valor. */
export function obtenerCamposNoVaciados(cambios: CambiosCliente, actualizado: Cliente): CampoContacto[] {
  return CAMPOS_CONTACTO.filter((campo) => cambios[campo] === null && actualizado[campo] !== null);
}

export const columnasCsvClientes: ColumnaCsv<Cliente>[] = [
  { encabezado: "Nombre", valor: (cliente) => cliente.nombre },
  { encabezado: "Teléfono", valor: (cliente) => cliente.telefono },
  { encabezado: "Correo", valor: (cliente) => cliente.correo },
];
