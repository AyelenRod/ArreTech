export type EstadoSistema =
  | { estado: "en_linea"; latenciaMs: number }
  | { estado: "sin_respuesta" }
  | { estado: "error" };
