const CODIGOS_ERROR = [
  "BAD_REQUEST",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "VALIDATION_ERROR",
  "INTERNAL_ERROR",
] as const;

export type CodigoError = (typeof CODIGOS_ERROR)[number];

export interface ErrorOperacion {
  codigo: CodigoError;
  mensaje: string;
}

export type ResultadoConsulta<T> =
  | { estado: "ok"; datos: T }
  | ({ estado: "sin_permiso" } & ErrorOperacion)
  | ({ estado: "error" } & ErrorOperacion);

export type ResultadoAccion<T> = { ok: true; datos: T } | ({ ok: false } & ErrorOperacion);

export function aCodigoError(codigo: string | undefined): CodigoError {
  return CODIGOS_ERROR.find((conocido) => conocido === codigo) ?? "INTERNAL_ERROR";
}
