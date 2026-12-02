import { cn } from "@/lib/cn";
import { obtenerEstadoSistema } from "../services/salud.service";

const PRESENTACION = {
  en_linea: { texto: "En línea", punto: "bg-success" },
  sin_respuesta: { texto: "Sin respuesta", punto: "bg-danger" },
  error: { texto: "Con error", punto: "bg-danger" },
  comprobando: { texto: "Comprobando…", punto: "bg-default-300 animate-pulse" },
} as const;

interface TarjetaEstadoProps {
  estado: keyof typeof PRESENTACION;
  latencia: string;
}

function TarjetaEstado({ estado, latencia }: TarjetaEstadoProps) {
  const { texto, punto } = PRESENTACION[estado];
  return (
    <div className="m-3 rounded-lg border border-default-200 bg-default-50 px-3 py-2.5 text-xs" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span className="font-semibold uppercase tracking-wide text-default-600">Estado sistema</span>
        <span className="flex items-center gap-1.5 whitespace-nowrap font-medium text-default-700">
          <span className={cn("size-2 shrink-0 rounded-full", punto)} aria-hidden />
          {texto}
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2 text-default-500">
        <span>Latencia</span>
        <span className="whitespace-nowrap font-medium text-default-700">{latencia}</span>
      </div>
    </div>
  );
}

export async function EstadoSistema() {
  const resultado = await obtenerEstadoSistema();
  return (
    <TarjetaEstado
      estado={resultado.estado}
      latencia={resultado.estado === "en_linea" ? `${resultado.latenciaMs} ms` : "—"}
    />
  );
}

export function EstadoSistemaCargando() {
  return <TarjetaEstado estado="comprobando" latencia="—" />;
}
