import type { ResultadoAccion } from "@/lib/api/resultados";

export async function ejecutarAccion<T>(accion: Promise<ResultadoAccion<T>>): Promise<void> {
  const resultado = await accion;
  if (!resultado.ok) throw new Error(resultado.mensaje);
}
