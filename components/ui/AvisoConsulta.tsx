"use client";

import { Lock, RefreshCw, ServerCrash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ActionBanner } from "./ActionBanner";
import { ActionButton } from "./ActionButton";

interface AvisoConsultaProps {
  recurso: string;
  mensajeError?: string;
}

export function AvisoConsulta({ recurso, mensajeError }: AvisoConsultaProps) {
  const router = useRouter();
  const [reintentando, iniciarReintento] = useTransition();

  if (mensajeError === undefined) {
    return (
      <ActionBanner
        tono="advertencia"
        icono={<Lock />}
        titulo={`Sin acceso a ${recurso}`}
        descripcion="Tu cuenta no tiene permiso para consultar esta información."
      />
    );
  }

  return (
    <ActionBanner
      tono="peligro"
      icono={<ServerCrash />}
      titulo={`No se pudo cargar la información de ${recurso}`}
      descripcion={mensajeError}
      acciones={
        <ActionButton
          icono={<RefreshCw />}
          isLoading={reintentando}
          onPress={() => iniciarReintento(() => router.refresh())}
        >
          Reintentar
        </ActionButton>
      }
    />
  );
}
