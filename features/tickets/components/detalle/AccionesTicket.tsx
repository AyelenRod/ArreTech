"use client";

import { Ban, PenLine, UserCog } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { actualizarTicket } from "../../services/tickets.actions";
import type { EstadoTicket, Tecnico, Ticket } from "../../types";
import { accionesEstado, estadosTicket, transicionesEstado } from "../../utils";
import { AsignarTecnicoModal } from "./AsignarTecnicoModal";
import { CancelarTicketModal } from "./CancelarTicketModal";
import { EditarTicketDrawer } from "./EditarTicketDrawer";
import { ejecutarAccion } from "./ejecutarAccion";

interface AccionesTicketProps {
  ticket: Ticket;
  tecnicos: ResultadoConsulta<Tecnico[]>;
  puedeGestionarPiezas: boolean;
}

type Ventana = "editar" | "asignar" | "cancelar" | null;

export function AccionesTicket({ ticket, tecnicos, puedeGestionarPiezas }: AccionesTicketProps) {
  const [ventana, setVentana] = useState<Ventana>(null);
  const [estadoDestino, setEstadoDestino] = useState<EstadoTicket | null>(null);
  const cerrar = () => setVentana(null);
  const cancelacionBloqueada = ticket.piezas.length > 0 && !puedeGestionarPiezas;

  return (
    <section aria-label="Acciones del ticket" className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {transicionesEstado[ticket.estado].map((estado, indice) => (
          <ActionButton
            key={estado}
            variante={indice === 0 ? "primario" : "secundario"}
            onPress={() => setEstadoDestino(estado)}
          >
            {accionesEstado[estado]}
          </ActionButton>
        ))}
        <ActionButton variante="secundario" icono={<PenLine />} onPress={() => setVentana("editar")}>
          Actualizar datos
        </ActionButton>
        <ActionButton variante="secundario" icono={<UserCog />} onPress={() => setVentana("asignar")}>
          Asignar técnico
        </ActionButton>
        <ActionButton
          variante="fantasma"
          icono={<Ban />}
          onPress={() => setVentana("cancelar")}
          isDisabled={cancelacionBloqueada}
          className="text-danger"
        >
          Cancelar ticket
        </ActionButton>
      </div>
      {cancelacionBloqueada && (
        <p className="text-xs text-default-500">
          Este ticket tiene piezas. Pide a un Administrador o Técnico que lo cancele para devolverlas al inventario.
        </p>
      )}

      <ConfirmModal
        abierto={estadoDestino !== null}
        titulo={estadoDestino ? (accionesEstado[estadoDestino] ?? "Cambiar estado") : "Cambiar estado"}
        descripcion={
          estadoDestino === "entregado"
            ? "Confirma que el cliente recibió el equipo. Un ticket entregado ya no se puede modificar."
            : `El ticket pasará de ${estadosTicket[ticket.estado].etiqueta} a ${
                estadoDestino ? estadosTicket[estadoDestino].etiqueta : ""
              }.`
        }
        textoConfirmar="Confirmar"
        onConfirmar={() =>
          estadoDestino ? ejecutarAccion(actualizarTicket(ticket.uuid, { estado: estadoDestino })) : undefined
        }
        onCerrar={() => setEstadoDestino(null)}
      />
      <EditarTicketDrawer ticket={ticket} abierto={ventana === "editar"} onCerrar={cerrar} />
      <AsignarTecnicoModal ticket={ticket} abierto={ventana === "asignar"} tecnicos={tecnicos} onCerrar={cerrar} />
      <CancelarTicketModal
        ticket={ticket}
        abierto={ventana === "cancelar"}
        puedeGestionarPiezas={puedeGestionarPiezas}
        onCerrar={cerrar}
      />
    </section>
  );
}
