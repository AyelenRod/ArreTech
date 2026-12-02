export interface Cliente {
  uuid: string;
  nombre: string;
  telefono: string | null;
  correo: string | null;
}

export type NuevoCliente = Omit<Cliente, "uuid">;

/** Cuerpo de `PATCH /clientes/{uuid}`: solo los campos que cambiaron. */
export type CambiosCliente = Partial<NuevoCliente>;

export interface KpisClientes {
  total: number;
  conTelefono: number;
  conCorreo: number;
}
