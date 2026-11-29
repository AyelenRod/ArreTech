import { Activity, Archive } from "lucide-react";
import { InsigniaIcono } from "./InsigniaIcono";

export function InsigniaEstatus({ activo }: { activo: boolean }) {
  return <InsigniaIcono icono={activo ? Activity : Archive} etiqueta={activo ? "Activo" : "Inactivo"} />;
}
