import type { ColumnaTabla } from "@/components/ui/DataTable";
import { InsigniaEstatus } from "@/components/ui/InsigniaEstatus";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import { formatearFecha } from "@/lib/format";
import type { Usuario } from "../types";
import { formatearTiempoTranscurrido, obtenerFolioUsuario, obtenerNombreCompleto, rolesUsuario } from "../utils";

export function crearColumnasUsuarios(fechaCorte: string): ColumnaTabla<Usuario>[] {
  return [
    {
      clave: "usuario",
      encabezado: "Usuario",
      sinSalto: true,
      celda: (usuario) => (
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2">
            <span
              className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[rolesUsuario[usuario.rol].tono])}
              aria-hidden
            />
            <span className="font-semibold text-primary-700">{obtenerFolioUsuario(usuario)}</span>
          </span>
          <span className="pl-4 text-xs text-default-500">Desde {usuario.fechaAlta.slice(0, 4)}</span>
        </div>
      ),
    },
    {
      clave: "nombre",
      encabezado: "Nombre y correo",
      className: "min-w-52",
      celda: (usuario) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{obtenerNombreCompleto(usuario)}</span>
          <span className="break-all text-xs text-default-500">{usuario.correo}</span>
          <span className="whitespace-nowrap text-xs text-default-500">{usuario.telefono}</span>
        </div>
      ),
    },
    {
      clave: "rol",
      encabezado: "Rol",
      sinSalto: true,
      celda: ({ rol }) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{rolesUsuario[rol].etiqueta}</span>
          <span className="text-default-600">{rolesUsuario[rol].alcance}</span>
        </div>
      ),
    },
    {
      clave: "modulos",
      encabezado: "Módulos",
      sinSalto: true,
      celda: (usuario) => (
        <div className="flex flex-col items-start gap-1.5">
          <span className="text-default-900">{rolesUsuario[usuario.rol].modulos.length} módulos</span>
          <InsigniaEstatus activo={usuario.estatus === "activo"} />
        </div>
      ),
    },
    {
      clave: "ultimoAcceso",
      encabezado: "Último acceso",
      sinSalto: true,
      celda: ({ ultimoAcceso }) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-default-900">{formatearFecha(ultimoAcceso)}</span>
          <span className="text-xs text-default-500">{formatearTiempoTranscurrido(ultimoAcceso, fechaCorte)}</span>
        </div>
      ),
    },
  ];
}
