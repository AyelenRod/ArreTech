export type EstadoTicket =
  | "recibido"
  | "en_diagnostico"
  | "en_reparacion"
  | "esperando_pieza"
  | "terminado"
  | "entregado"
  | "cancelado";

export interface PiezaTicket {
  uuid: string;
  productoUuid: string;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
}

export interface Ticket {
  uuid: string;
  fechaCreacion: string;
  clienteUuid: string;
  clienteNombre: string;
  tipoEquipo: string;
  equipoModelo: string;
  numeroSerie: string | null;
  especificaciones: string | null;
  usuarioAperturaUuid: string;
  usuarioAperturaNombre: string;
  tecnicoUuid: string | null;
  tecnicoNombre: string | null;
  descripcionProblema: string;
  estado: EstadoTicket;
  fechaEntrega: string | null;
  costoManoObra: number;
  costoTotal: number | null;
  evidencias: string | null;
  piezas: PiezaTicket[];
}

export type NuevoTicket = Pick<
  Ticket,
  | "clienteUuid"
  | "tipoEquipo"
  | "equipoModelo"
  | "numeroSerie"
  | "especificaciones"
  | "descripcionProblema"
  | "fechaEntrega"
>;

export type ActualizacionTicket = Partial<
  Pick<
    Ticket,
    "estado" | "tecnicoUuid" | "descripcionProblema" | "fechaEntrega" | "costoManoObra" | "evidencias"
  >
>;

export interface PermisosTicket {
  editar: boolean;
  editarDescripcion: boolean;
  piezas: boolean;
  recepcion: boolean;
}

export interface Tecnico {
  uuid: string;
  nombre: string;
  apellido: string;
}

export type TabTickets = "todos" | EstadoTicket;

export interface FiltrosTickets {
  busqueda: string;
  responsable: string;
  tipoEquipo: string;
  soloMios: boolean;
}

export interface KpisTickets {
  activos: number;
  enTaller: number;
  esperandoPieza: number;
  porEntregar: number;
}
