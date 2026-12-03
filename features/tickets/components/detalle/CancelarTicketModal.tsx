"use client";

import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { actualizarTicket } from "../../services/tickets.actions";
import type { Ticket } from "../../types";
import { ejecutarAccion } from "./ejecutarAccion";

interface CancelarTicketModalProps {
  ticket: Ticket;
  abierto: boolean;
  onCerrar: () => void;
  onActualizar: (ticket: Ticket) => void;
}

export function CancelarTicketModal({ ticket, abierto, onCerrar, onActualizar }: CancelarTicketModalProps) {
  const confirmar = async () => {
    onActualizar(await ejecutarAccion(actualizarTicket(ticket.uuid, { estado: "cancelado" })));
  };

  return (
    <ConfirmModal
      abierto={abierto}
      titulo="Cancelar ticket"
      textoConfirmar="Cancelar ticket"
      tono="peligro"
      onConfirmar={confirmar}
      onCerrar={onCerrar}
      descripcion={
        <div className="flex flex-col gap-3">
          <p>Un ticket cancelado ya no se puede modificar.</p>
          {ticket.piezas.length > 0 && (
            <p>Las piezas agregadas regresarán al inventario automáticamente al cancelar.</p>
          )}
        </div>
      }
    />
  );
}
