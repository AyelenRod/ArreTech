"use client";

import { Input, Textarea } from "@heroui/react";
import type { OpcionSelect } from "@/components/ui/FilterBar";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import { FormSelect } from "@/components/ui/FormSelect";
import { crearTicket } from "../services/tickets.actions";
import type { Ticket } from "../types";
import { LIMITES_NUEVO_TICKET, TIPOS_EQUIPO, validarNuevoTicket } from "../utils";

export interface OpcionesCliente {
  opciones: OpcionSelect[];
  error?: string;
}

interface NuevoTicketDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onCreado: (ticket: Ticket) => void;
  clientes: OpcionesCliente;
}

const opcionesTipoEquipo = TIPOS_EQUIPO.map((valor) => ({ valor, etiqueta: valor }));

function describirClientes({ opciones, error }: OpcionesCliente): string | undefined {
  if (error) return `No se pudo cargar la lista de clientes: ${error}`;
  return opciones.length === 0 ? "No hay clientes. Regístralo primero en la sección Clientes." : undefined;
}

export function NuevoTicketDrawer({ abierto, onCerrar, onCreado, clientes }: NuevoTicketDrawerProps) {
  const enviar = async (datos: DatosFormulario) => {
    const resultado = await crearTicket({
      clienteUuid: datos.clienteUuid,
      tipoEquipo: datos.tipoEquipo,
      equipoModelo: datos.equipoModelo,
      numeroSerie: datos.numeroSerie || null,
      especificaciones: datos.especificaciones || null,
      descripcionProblema: datos.descripcionProblema,
      fechaEntrega: datos.fechaEntrega ? new Date(datos.fechaEntrega).toISOString() : null,
    });
    if (!resultado.ok) throw new Error(resultado.mensaje);
    onCreado(resultado.datos);
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={onCerrar}
      variante="drawer"
      titulo="Abrir nuevo ticket"
      descripcion="Se registrará en estado Recibido y quedará a tu nombre hasta que se asigne un técnico."
      textoEnviar="Abrir ticket"
      validar={validarNuevoTicket}
      onEnviar={enviar}
    >
      <FormSelect
        name="clienteUuid"
        etiqueta="Cliente"
        placeholder="Selecciona un cliente"
        opciones={clientes.opciones}
        descripcion={describirClientes(clientes)}
        isRequired
      />

      <div className="grid gap-4 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
        <FormSelect
          name="tipoEquipo"
          etiqueta="Tipo de equipo"
          opciones={opcionesTipoEquipo}
          valorInicial={TIPOS_EQUIPO[0]}
          isRequired
        />
        <Input
          name="equipoModelo"
          label="Equipo / modelo"
          labelPlacement="outside-top"
          placeholder="Ej. Dell Latitude 5420"
          variant="bordered"
          maxLength={LIMITES_NUEVO_TICKET.modelo}
          isRequired
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="numeroSerie"
          label="Número de serie"
          labelPlacement="outside-top"
          placeholder="Ej. 12L-9912A-RX"
          variant="bordered"
          maxLength={LIMITES_NUEVO_TICKET.numeroSerie}
          description="Opcional."
        />
        <Input
          name="especificaciones"
          label="Especificaciones"
          labelPlacement="outside-top"
          placeholder="Ej. Core i5 · 16 GB RAM"
          variant="bordered"
          maxLength={LIMITES_NUEVO_TICKET.especificaciones}
          description="Opcional."
        />
      </div>

      <Textarea
        name="descripcionProblema"
        label="Falla reportada"
        labelPlacement="outside"
        placeholder="Describe lo que reporta el cliente (ej. no enciende tras conectar el cargador)."
        variant="bordered"
        minRows={3}
        maxLength={LIMITES_NUEVO_TICKET.falla}
        isRequired
      />

      <Input
        name="fechaEntrega"
        type="datetime-local"
        label="Fecha compromiso de entrega"
        labelPlacement="outside-top"
        placeholder=" "
        variant="bordered"
        description="Opcional. Se acuerda con el cliente al recibir el equipo."
      />
    </FormOverlay>
  );
}
