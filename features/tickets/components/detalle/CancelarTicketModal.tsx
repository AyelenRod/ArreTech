"use client";

import { Checkbox } from "@heroui/react";
import { useState } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { cancelarTicket } from "../../services/tickets.actions";
import type { Ticket } from "../../types";
import { ejecutarAccion } from "./ejecutarAccion";

interface CancelarTicketModalProps {
  ticket: Ticket;
  abierto: boolean;
  puedeGestionarPiezas: boolean;
  onCerrar: () => void;
}

export function CancelarTicketModal({ ticket, abierto, puedeGestionarPiezas, onCerrar }: CancelarTicketModalProps) {
  const [devolverPiezas, setDevolverPiezas] = useState(true);
  const tienePiezas = ticket.piezas.length > 0;

  const confirmar = () => {
    const piezas = tienePiezas && devolverPiezas && puedeGestionarPiezas ? ticket.piezas.map(({ uuid }) => uuid) : [];
    return ejecutarAccion(cancelarTicket(ticket.uuid, piezas));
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
          {tienePiezas && (
            <>
              <p>Cancelar no devuelve las piezas al inventario automáticamente.</p>
              <Checkbox isSelected={devolverPiezas} onValueChange={setDevolverPiezas}>
                <span className="text-sm">Devolver las piezas al inventario antes de cancelar</span>
              </Checkbox>
              {!devolverPiezas && (
                <p className="font-semibold text-danger">Las piezas quedarán descontadas del stock.</p>
              )}
            </>
          )}
        </div>
      }
    />
  );
}
