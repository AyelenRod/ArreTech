import { Pencil, UserX } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { ColumnaTabla } from "@/components/ui/DataTable";
import { InsigniaEstatus } from "@/components/ui/InsigniaEstatus";
import { clasesTonoPunto } from "@/components/ui/tonos";
import { cn } from "@/lib/cn";
import type { Rol, Usuario } from "../types";
import { obtenerNombreCompleto, obtenerTonoRol } from "../utils";

interface AccionesUsuario {
  uuidSesion: string;
  onEditar: (usuario: Usuario) => void;
  onDarDeBaja: (usuario: Usuario) => void;
}

export function crearColumnasUsuarios(
  roles: Rol[],
  { uuidSesion, onEditar, onDarDeBaja }: AccionesUsuario,
): ColumnaTabla<Usuario>[] {
  const descripciones = new Map(roles.map((rol) => [rol.nombre, rol.descripcion]));

  return [
    {
      clave: "usuario",
      encabezado: "Usuario",
      sinSalto: true,
      celda: (usuario) => (
        <span className="flex items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", clasesTonoPunto[obtenerTonoRol(usuario.rol)])}
            aria-hidden
          />
          <span className="font-semibold text-primary-700">{usuario.numeroEmpleado ?? "Sin número"}</span>
        </span>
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
          {usuario.telefono && (
            <span className="whitespace-nowrap text-xs text-default-500">{usuario.telefono}</span>
          )}
        </div>
      ),
    },
    {
      clave: "rol",
      encabezado: "Rol",
      className: "min-w-64",
      celda: ({ rol }) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-default-900">{rol}</span>
          {descripciones.get(rol) && <span className="text-xs text-default-500">{descripciones.get(rol)}</span>}
        </div>
      ),
    },
    {
      clave: "estado",
      encabezado: "Estado",
      sinSalto: true,
      celda: (usuario) => <InsigniaEstatus activo={usuario.estado === "activo"} />,
    },
    {
      clave: "acciones",
      encabezado: "Acciones",
      alineacion: "derecha",
      sinSalto: true,
      celda: (usuario) => {
        const nombre = obtenerNombreCompleto(usuario);
        return (
          <div className="flex justify-end gap-1">
            <ActionButton
              variante="fantasma"
              soloIcono
              icono={<Pencil />}
              aria-label={`Editar a ${nombre}`}
              onPress={() => onEditar(usuario)}
            />
            {usuario.uuid !== uuidSesion && (
              <ActionButton
                variante="fantasma"
                soloIcono
                icono={<UserX />}
                aria-label={`Dar de baja a ${nombre}`}
                onPress={() => onDarDeBaja(usuario)}
                className="text-danger"
              />
            )}
          </div>
        );
      },
    },
  ];
}
