export type ResultadoConsulta<T> =
  | { estado: "ok"; datos: T }
  | { estado: "sin_permiso" }
  | { estado: "error"; mensaje: string };

export type ResultadoAccion<T> = { ok: true; datos: T } | { ok: false; mensaje: string };
