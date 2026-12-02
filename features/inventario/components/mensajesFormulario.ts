interface ResultadoValidacion {
  validationDetails: ValidityState;
  validationErrors: string[];
}

/** Mensaje en español para campos obligatorios vacíos; el resto viene de `validate`. */
export function mensajeError(siFalta: string) {
  return ({ validationDetails, validationErrors }: ResultadoValidacion) =>
    validationDetails.valueMissing ? siFalta : validationErrors.join(" ");
}

/** 409 de `POST`/`PATCH /productos`: el nombre ya lo usa otro producto activo. */
export function mensajeErrorProducto(resultado: { codigo: string; mensaje: string }, nombre: string): string {
  return resultado.codigo === "CONFLICT"
    ? `Ya existe otro producto activo llamado "${nombre}". Usa un nombre distinto.`
    : resultado.mensaje;
}
