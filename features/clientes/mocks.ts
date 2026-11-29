import type { Cliente } from "./types";

export const FECHA_CORTE_MOCK = "2026-11-28T12:00:00-06:00";

const TOTAL_CLIENTES = 248;
const PRIMER_ID_NUEVO = 232;
const ULTIMO_ID_EMPRESA = 245;
const NUEVOS_CON_TICKETS = [234, 240, 246];

const clientesDestacados: Cliente[] = [
  {
    id: 1,
    nombre: "Consultoría Ramos S.A. de C.V.",
    correo: "ramos@consultoria.mx",
    telefono: "+52 961 123 4567",
    rfc: "XEM010101001",
    ciudad: "Tuxtla Gutiérrez",
    tipo: "empresa",
    estatus: "activo",
    totalTickets: 12,
    ticketsActivos: 2,
    fechaAlta: "2024-03-11T12:00:00-06:00",
    ultimaCompra: { fecha: "2026-11-18T12:00:00-06:00", vendedor: "M. Torres", area: "Ventas" },
  },
  {
    id: 2,
    nombre: "Alejandro Peña",
    correo: "alejandro.pena@correo.mx",
    telefono: "+52 961 234 5678",
    rfc: "XPER010101002",
    ciudad: "San Cristóbal de las Casas",
    tipo: "particular",
    estatus: "activo",
    totalTickets: 8,
    ticketsActivos: 1,
    fechaAlta: "2023-07-02T12:00:00-06:00",
    ultimaCompra: { fecha: "2026-11-15T12:00:00-06:00", vendedor: "M. Torres", area: "Ventas" },
  },
  {
    id: 3,
    nombre: "Logística Transgasa",
    correo: "contacto@transgasa.mx",
    telefono: "+52 961 345 6789",
    rfc: "XEM010101003",
    ciudad: "Tapachula",
    tipo: "empresa",
    estatus: "inactivo",
    totalTickets: 5,
    ticketsActivos: 0,
    fechaAlta: "2025-01-20T12:00:00-06:00",
    ultimaCompra: { fecha: "2026-11-02T12:00:00-06:00", vendedor: "A. Ruiz", area: "Bodega" },
  },
];

const nombres = ["María", "José", "Lucía", "Carlos", "Fernanda", "Jorge", "Daniela", "Luis", "Paola", "Héctor", "Sofía", "Iván", "Karla"];
const apellidos = ["López", "Hernández", "García", "Martínez", "Pérez", "Gómez", "Díaz", "Cruz", "Morales", "Ruiz", "Castro"];
const girosEmpresa = ["Comercializadora", "Constructora", "Grupo", "Servicios", "Distribuidora"];
const nombresEmpresa = ["del Sureste", "Altamira", "Chiapaneca", "Monte Real", "La Ceiba", "Soconusco", "El Mirador"];
const ciudades = ["Tuxtla Gutiérrez", "San Cristóbal de las Casas", "Tapachula", "Comitán", "Palenque"];
const vendedores = [
  { vendedor: "M. Torres", area: "Ventas" },
  { vendedor: "A. Ruiz", area: "Bodega" },
  { vendedor: "L. Gómez", area: "Ventas" },
];

function elegir<T>(lista: T[], indice: number): T {
  return lista[indice % lista.length];
}

function fechaIso(anio: number, mes: number, dia: number): string {
  return `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}T12:00:00-06:00`;
}

function generarCliente(id: number): Cliente {
  const esEmpresa = id % 7 === 0 && id < ULTIMO_ID_EMPRESA;
  const esNuevo = id >= PRIMER_ID_NUEVO;
  const esInactivo = id <= 215 && id % 14 === 5;
  const tieneTicketsActivos = esNuevo ? NUEVOS_CON_TICKETS.includes(id) : id <= 212 && id % 4 === 0;
  const ticketsActivos = tieneTicketsActivos ? 1 + (id % 3) : 0;
  const nombre = esEmpresa
    ? `${elegir(girosEmpresa, id)} ${elegir(nombresEmpresa, Math.floor(id / 7))}`
    : `${elegir(nombres, id)} ${elegir(apellidos, id * 3)}`;
  const diaAlta = 1 + (id % 14);

  return {
    id,
    nombre,
    correo: `cliente${id}@correo.example`,
    telefono: `+52 961 000 ${String(id).padStart(4, "0")}`,
    rfc: `${esEmpresa ? "XEM" : "XPER"}010101${String(id).padStart(3, "0")}`,
    ciudad: elegir(ciudades, id),
    tipo: esEmpresa ? "empresa" : "particular",
    estatus: esInactivo ? "inactivo" : "activo",
    totalTickets: ticketsActivos + (esNuevo ? 0 : id % 9),
    ticketsActivos,
    fechaAlta: esNuevo ? fechaIso(2026, 11, diaAlta) : fechaIso(2023 + (id % 3), 1 + (id % 12), 1 + (id % 28)),
    ultimaCompra: {
      fecha: esNuevo ? fechaIso(2026, 11, diaAlta + (id % 12)) : fechaIso(2026, 1 + (id % 10), 1 + (id % 28)),
      ...elegir(vendedores, id),
    },
  };
}

export const clientesMock: Cliente[] = [
  ...clientesDestacados,
  ...Array.from({ length: TOTAL_CLIENTES - clientesDestacados.length }, (_, indice) =>
    generarCliente(indice + clientesDestacados.length + 1),
  ),
];
