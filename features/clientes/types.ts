export type TipoCliente = "particular" | "empresa";

export type EstatusCliente = "activo" | "inactivo";

export interface Cliente {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  rfc: string;
  ciudad: string;
  tipo: TipoCliente;
  estatus: EstatusCliente;
  totalTickets: number;
  ticketsActivos: number;
  fechaAlta: string;
  ultimaCompra: {
    fecha: string;
    vendedor: string;
    area: string;
  };
}

export type TabClientes = "todos" | "particulares" | "empresas" | "con_tickets" | "inactivos";

export interface FiltrosClientes {
  busqueda: string;
  tipo: TipoCliente | "";
  ciudad: string;
  estatus: EstatusCliente | "";
  soloNuevos: boolean;
}

export interface KpisClientes {
  total: number;
  activos: number;
  empresas: number;
  nuevosDelMes: number;
  nuevosConTickets: number;
}
