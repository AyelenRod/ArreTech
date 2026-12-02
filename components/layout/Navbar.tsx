"use client";

import { Button } from "@heroui/react";
import { Menu } from "lucide-react";
import type { SesionUsuario } from "@/lib/auth/tipos";
import { MenuCuenta } from "./MenuCuenta";

interface NavbarProps {
  sesion: SesionUsuario;
  onAbrirMenu: () => void;
}

export function Navbar({ sesion, onAbrirMenu }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-default-200 bg-white/90 px-4 backdrop-blur sm:gap-4 sm:px-6">
      <Button
        isIconOnly
        variant="light"
        aria-label="Abrir menú"
        className="lg:hidden"
        onPress={onAbrirMenu}
      >
        <Menu className="size-5" />
      </Button>

      <div className="ml-auto flex min-w-0 items-center">
        <MenuCuenta sesion={sesion} />
      </div>
    </header>
  );
}
