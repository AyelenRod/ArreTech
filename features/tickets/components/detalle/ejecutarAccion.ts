import type { ResultadoAccion } from "@/lib/api/resultados";

export async function ejecutarAccion<T>(accion: Promise<ResultadoAccion<T>>): Promise<T> {
  const resultado = await accion;
  if (!resultado.ok) throw new Error(resultado.mensaje);
  return resultado.datos;
}
