import type { LucideIcon } from "lucide-react";

interface InsigniaIconoProps {
  icono: LucideIcon;
  etiqueta: string;
}

export function InsigniaIcono({ icono: Icono, etiqueta }: InsigniaIconoProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">
      <Icono className="size-3 shrink-0" aria-hidden />
      {etiqueta}
    </span>
  );
}
