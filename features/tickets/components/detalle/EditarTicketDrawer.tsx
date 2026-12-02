"use client";

import { Input, Textarea } from "@heroui/react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { actualizarTicket } from "../../services/tickets.actions";
import type { Ticket } from "../../types";
import { aValorFechaLocal, LIMITES_NUEVO_TICKET, obtenerCambios, validarEdicionTicket } from "../../utils";
import { ejecutarAccion } from "./ejecutarAccion";

interface EditarTicketDrawerProps {
  ticket: Ticket;
  abierto: boolean;
  onCerrar: () => void;
}

export function EditarTicketDrawer({ ticket, abierto, onCerrar }: EditarTicketDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const cambios = obtenerCambios(ticket, datos);
    if (Object.keys(cambios).length === 0) return;
    await ejecutarAccion(actualizarTicket(ticket.uuid, cambios));
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Actualizar ticket"
      descripcion="El total se calcula automáticamente con las piezas y la mano de obra."
      textoEnviar="Guardar cambios"
      validar={validarEdicionTicket}
      onEnviar={enviar}
    >
      <Textarea
        name="descripcionProblema"
        label="Falla reportada"
        labelPlacement="outside"
        variant="bordered"
        minRows={3}
        maxLength={LIMITES_NUEVO_TICKET.falla}
        defaultValue={ticket.descripcionProblema}
        isRequired
      />
      <Input
        name="costoManoObra"
        label="Mano de obra (MXN)"
        labelPlacement="outside-top"
        inputMode="decimal"
        variant="bordered"
        defaultValue={String(ticket.costoManoObra)}
        startContent={<span className="text-sm text-default-400">$</span>}
      />
      <Textarea
        name="evidencias"
        label="Evidencias"
        labelPlacement="outside"
        placeholder="Notas de lo revisado y encontrado en el equipo."
        description="Solo texto. Todavía no se pueden subir imágenes."
        variant="bordered"
        minRows={3}
        defaultValue={ticket.evidencias ?? ""}
      />
      <Input
        name="fechaEntrega"
        type="datetime-local"
        label="Fecha compromiso de entrega"
        labelPlacement="outside-top"
        placeholder=" "
        variant="bordered"
        defaultValue={aValorFechaLocal(ticket.fechaEntrega)}
      />
    </FormOverlay>
  );
}
