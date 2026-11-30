"use client";

import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import { LogOut } from "lucide-react";
import { useTransition } from "react";
import { cerrarSesion } from "@/features/auth/services/auth.actions";
import type { SesionUsuario } from "@/lib/auth/tipos";

export function MenuCuenta({ sesion }: { sesion: SesionUsuario }) {
  const [, iniciarCierre] = useTransition();
  const nombreCompleto = `${sesion.nombre} ${sesion.apellido}`;

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <button
          type="button"
          aria-label={`Cuenta de ${nombreCompleto}`}
          className="flex min-w-0 items-center gap-3 rounded-lg outline-primary sm:border-l sm:border-default-200 sm:pl-3"
        >
          <span className="hidden min-w-0 text-right md:block">
            <span className="block truncate text-sm font-semibold text-default-900">{nombreCompleto}</span>
            <span className="block truncate text-xs text-default-500">{sesion.rol}</span>
          </span>
          <Avatar
            name={sesion.iniciales}
            getInitials={(nombre) => nombre}
            size="sm"
            color="primary"
            className="shrink-0"
          />
        </button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Opciones de la cuenta" disabledKeys={["cuenta"]}>
        <DropdownItem key="cuenta" showDivider textValue={nombreCompleto} className="opacity-100">
          <span className="block font-semibold text-default-900">{nombreCompleto}</span>
          <span className="block text-xs text-default-500">{sesion.correo}</span>
          <span className="block text-xs text-default-500">{sesion.rol}</span>
        </DropdownItem>
        <DropdownItem
          key="salir"
          color="danger"
          startContent={<LogOut className="size-4" aria-hidden />}
          onPress={() => iniciarCierre(() => cerrarSesion())}
        >
          Cerrar sesión
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
