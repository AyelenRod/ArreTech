import { Activity, Archive } from "lucide-react";

export function InsigniaEstatus({ activo }: { activo: boolean }) {
  const Icono = activo ? Activity : Archive;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">
      <Icono className="size-3 shrink-0" aria-hidden />
      {activo ? "Activo" : "Inactivo"}
    </span>
  );
}
