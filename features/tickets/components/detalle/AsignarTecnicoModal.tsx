"use client";

import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { actualizarTicket } from "../../services/tickets.actions";
import type { Tecnico, Ticket } from "../../types";
import { ejecutarAccion } from "./ejecutarAccion";

interface AsignarTecnicoModalProps {
  ticket: Ticket;
  abierto: boolean;
  tecnicos: ResultadoConsulta<Tecnico[]>;
  onCerrar: () => void;
}

export function AsignarTecnicoModal({ ticket, abierto, tecnicos, onCerrar }: AsignarTecnicoModalProps) {
  const lista = tecnicos.estado === "ok" ? tecnicos.datos : [];
  const asignado = lista.find((tecnico) => tecnico.uuid === ticket.usuarioUuid);
  const opciones = lista.map(({ uuid, nombre, apellido }) => ({ valor: uuid, etiqueta: `${nombre} ${apellido}` }));

  const enviar = async ({ usuarioUuid }: DatosFormulario) => {
    if (usuarioUuid === ticket.usuarioUuid) return;
    await ejecutarAccion(actualizarTicket(ticket.uuid, { usuarioUuid }));
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Asignar técnico"
      descripcion={`Responsable actual: ${ticket.usuarioNombre}`}
      textoEnviar="Asignar"
      onEnviar={enviar}
    >
      <FormSelect
        name="usuarioUuid"
        etiqueta="Técnico"
        placeholder="Selecciona un técnico"
        opciones={opciones}
        valorInicial={asignado?.uuid}
        descripcion={tecnicos.estado === "ok" ? undefined : `No se pudo cargar la lista: ${tecnicos.mensaje}`}
        isRequired
      />
    </FormOverlay>
  );
}
