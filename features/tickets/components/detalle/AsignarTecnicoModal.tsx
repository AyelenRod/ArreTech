"use client";

import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import type { ResultadoConsulta } from "@/lib/api/resultados";
import { actualizarTicket } from "../../services/tickets.actions";
import type { Tecnico, Ticket } from "../../types";
import { obtenerNombreTecnico } from "../../utils";
import { ejecutarAccion } from "./ejecutarAccion";

interface AsignarTecnicoModalProps {
  ticket: Ticket;
  abierto: boolean;
  tecnicos: ResultadoConsulta<Tecnico[]> | null;
  onCerrar: () => void;
  onActualizar: (ticket: Ticket) => void;
}

export function AsignarTecnicoModal({ ticket, abierto, tecnicos, onCerrar, onActualizar }: AsignarTecnicoModalProps) {
  const lista = tecnicos?.estado === "ok" ? tecnicos.datos : [];
  const asignado = lista.find((tecnico) => tecnico.uuid === ticket.tecnicoUuid);
  const opciones = lista.map(({ uuid, nombre, apellido }) => ({ valor: uuid, etiqueta: `${nombre} ${apellido}` }));
  const errorLista = tecnicos && tecnicos.estado !== "ok" ? `No se pudo cargar la lista: ${tecnicos.mensaje}` : undefined;

  const enviar = async ({ tecnicoUuid }: DatosFormulario) => {
    if (tecnicoUuid === ticket.tecnicoUuid) return;
    onActualizar(await ejecutarAccion(actualizarTicket(ticket.uuid, { tecnicoUuid })));
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Asignar técnico"
      descripcion={`Técnico actual: ${obtenerNombreTecnico(ticket)}`}
      textoEnviar="Asignar"
      onEnviar={enviar}
    >
      <FormSelect
        name="tecnicoUuid"
        etiqueta="Técnico"
        placeholder="Selecciona un técnico"
        opciones={opciones}
        valorInicial={asignado?.uuid}
        descripcion={errorLista}
        isRequired
      />
    </FormOverlay>
  );
}
