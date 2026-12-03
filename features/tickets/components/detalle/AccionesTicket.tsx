"use client";

import { Ban, PenLine, UserCog } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { actualizarTicket } from "../../services/tickets.actions";
import type { EstadoTicket, PermisosTicket, Tecnico, Ticket } from "../../types";
import { accionesEstado, estadosTicket, obtenerTransiciones, puedeTransicionar } from "../../utils";
import { AsignarTecnicoModal } from "./AsignarTecnicoModal";
import { CancelarTicketModal } from "./CancelarTicketModal";
import { EditarTicketDrawer } from "./EditarTicketDrawer";
import { ejecutarAccion } from "./ejecutarAccion";

interface AccionesTicketProps {
  ticket: Ticket;
  permisos: PermisosTicket;
  tecnicos: ResultadoConsulta<Tecnico[]> | null;
  onActualizar: (ticket: Ticket) => void;
}

type Ventana = "editar" | "asignar" | "cancelar" | null;

export function AccionesTicket({ ticket, permisos, tecnicos, onActualizar }: AccionesTicketProps) {
  const [ventana, setVentana] = useState<Ventana>(null);
  const [estadoDestino, setEstadoDestino] = useState<EstadoTicket | null>(null);
  const cerrar = () => setVentana(null);
  const puedeCancelar = permisos.recepcion && puedeTransicionar(ticket.estado, "cancelado");

  const cambiarEstado = async () => {
    if (!estadoDestino) return;
    onActualizar(await ejecutarAccion(actualizarTicket(ticket.uuid, { estado: estadoDestino })));
  };

  return (
    <section aria-label="Acciones del ticket" className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {obtenerTransiciones(ticket.estado, permisos.recepcion).map((estado, indice) => (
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
        {permisos.recepcion && (
          <ActionButton variante="secundario" icono={<UserCog />} onPress={() => setVentana("asignar")}>
            Asignar técnico
          </ActionButton>
        )}
        {puedeCancelar && (
          <ActionButton
            variante="fantasma"
            icono={<Ban />}
            onPress={() => setVentana("cancelar")}
            className="text-danger"
          >
            Cancelar ticket
          </ActionButton>
        )}
      </div>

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
        onConfirmar={cambiarEstado}
        onCerrar={() => setEstadoDestino(null)}
      />
      <EditarTicketDrawer
        ticket={ticket}
        abierto={ventana === "editar"}
        puedeEditarDescripcion={permisos.editarDescripcion}
        onCerrar={cerrar}
        onActualizar={onActualizar}
      />
      {permisos.recepcion && (
        <AsignarTecnicoModal
          ticket={ticket}
          abierto={ventana === "asignar"}
          tecnicos={tecnicos}
          onCerrar={cerrar}
          onActualizar={onActualizar}
        />
      )}
      {puedeCancelar && (
        <CancelarTicketModal
          ticket={ticket}
          abierto={ventana === "cancelar"}
          onCerrar={cerrar}
          onActualizar={onActualizar}
        />
      )}
    </section>
  );
}
