export interface Cliente {
  uuid: string;
  nombre: string;
  telefono: string | null;
  correo: string | null;
}

export type NuevoCliente = Omit<Cliente, "uuid">;

export interface KpisClientes {
  total: number;
  conTelefono: number;
  conCorreo: number;
}
