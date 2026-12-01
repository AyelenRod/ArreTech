"use client";

import { Plus, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { NuevoTicketDrawer, type OpcionesCliente } from "@/features/tickets/components/NuevoTicketDrawer";

export function AccionesPanel({ clientes }: { clientes: OpcionesCliente | null }) {
  const router = useRouter();
  const [actualizando, iniciarActualizacion] = useTransition();
  const [formularioAbierto, setFormularioAbierto] = useState(false);

  const actualizar = () => iniciarActualizacion(() => router.refresh());

  return (
    <>
      <ActionButton variante="secundario" icono={<RefreshCw />} isLoading={actualizando} onPress={actualizar}>
        Actualizar datos
      </ActionButton>
      {clientes && (
        <>
          <ActionButton icono={<Plus />} onPress={() => setFormularioAbierto(true)}>
            Abrir ticket
          </ActionButton>
          <NuevoTicketDrawer
            abierto={formularioAbierto}
            onCerrar={() => setFormularioAbierto(false)}
            onCreado={actualizar}
            clientes={clientes}
          />
        </>
      )}
    </>
  );
}
