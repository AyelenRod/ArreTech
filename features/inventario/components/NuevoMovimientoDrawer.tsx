"use client";

import { Input, Radio, RadioGroup, Select, SelectItem } from "@heroui/react";
import { useState } from "react";
import { FormOverlay, type DatosFormulario } from "@/components/ui/FormOverlay";
import type { SesionUsuario } from "@/lib/auth/tipos";
import { crearMovimiento } from "../services/movimientos.actions";
import type { Movimiento, NuevoMovimiento, Producto, TipoMovimiento } from "../types";
import { etiquetasTipo, formatearUnidades, stockTrasMovimiento, validarCantidad } from "../utils";
import { mensajeError } from "./mensajesFormulario";

interface NuevoMovimientoDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  /** `movimiento` llega en null si el backend guardó pero su respuesta no se pudo leer. */
  onCreado: (movimiento: Movimiento | null, datos: NuevoMovimiento) => Promise<void>;
  productos: Producto[];
  sesion: SesionUsuario;
}

export function NuevoMovimientoDrawer({ abierto, onCerrar, onCreado, productos, sesion }: NuevoMovimientoDrawerProps) {
  const [tipo, setTipo] = useState<TipoMovimiento | null>(null);

  const cerrar = () => {
    setTipo(null);
    onCerrar();
  };

  const enviar = async (datos: DatosFormulario) => {
    const nuevo: NuevoMovimiento = {
      productoUuid: datos.productoUuid,
      tipo: datos.tipo as TipoMovimiento,
      cantidad: Number(datos.cantidad),
      referencia: datos.referencia || null,
    };
    const resultado = await crearMovimiento(nuevo);
    if (!resultado.ok) throw new Error(resultado.mensaje);
    await onCreado(resultado.movimiento, nuevo);
  };

  return (
    <FormOverlay
      abierto={abierto}
      onCerrar={cerrar}
      variante="drawer"
      titulo="Nuevo movimiento"
      descripcion={`Se registrará a nombre de ${sesion.nombre} ${sesion.apellido}. Las salidas no pueden dejar el stock en negativo.`}
      textoEnviar={tipo ? `Registrar ${etiquetasTipo[tipo].toLowerCase()}` : "Registrar movimiento"}
      onEnviar={enviar}
    >
      <CamposMovimiento productos={productos} tipo={tipo} onCambiarTipo={setTipo} />
    </FormOverlay>
  );
}

interface CamposMovimientoProps {
  productos: Producto[];
  tipo: TipoMovimiento | null;
  onCambiarTipo: (tipo: TipoMovimiento) => void;
}

/** Vive dentro del drawer: su estado se reinicia cada vez que se cierra. */
function CamposMovimiento({ productos, tipo, onCambiarTipo }: CamposMovimientoProps) {
  const [productoUuid, setProductoUuid] = useState("");
  const [cantidad, setCantidad] = useState("");

  const producto = productos.find((p) => p.uuid === productoUuid);
  const errorCantidad = validarCantidad(cantidad, tipo, producto);
  const cantidadCapturada = cantidad.trim() !== "";
  const cantidadValida = /^\d+$/.test(cantidad.trim()) && !errorCantidad;

  return (
    <>
      <Select
        name="productoUuid"
        label="Producto"
        labelPlacement="outside-top"
        placeholder="Selecciona un producto"
        variant="bordered"
        isRequired
        selectedKeys={productoUuid ? [productoUuid] : []}
        onSelectionChange={(claves) => setProductoUuid(String(claves.currentKey ?? ""))}
        description={
          producto
            ? `Stock actual: ${formatearUnidades(producto.stockActual)} · Mín. ${formatearUnidades(producto.stockMinimo)}`
            : undefined
        }
        errorMessage={mensajeError("Selecciona el producto.")}
      >
        {productos.map((p) => (
          <SelectItem
            key={p.uuid}
            textValue={p.nombre}
            description={`Stock: ${formatearUnidades(p.stockActual)} · Mín. ${formatearUnidades(p.stockMinimo)}`}
          >
            {p.nombre}
          </SelectItem>
        ))}
      </Select>

      <RadioGroup
        name="tipo"
        label="Tipo de movimiento"
        orientation="horizontal"
        value={tipo}
        onValueChange={(valor) => onCambiarTipo(valor as TipoMovimiento)}
        isRequired
        errorMessage={mensajeError("Elige si es una entrada o una salida.")}
        classNames={{ label: "text-sm text-foreground" }}
      >
        {(Object.keys(etiquetasTipo) as TipoMovimiento[]).map((valor) => (
          <Radio key={valor} value={valor}>
            {etiquetasTipo[valor]}
          </Radio>
        ))}
      </RadioGroup>

      <Input
        name="cantidad"
        label="Cantidad"
        labelPlacement="outside-top"
        placeholder="Ej. 10"
        inputMode="numeric"
        variant="bordered"
        isRequired
        value={cantidad}
        onValueChange={setCantidad}
        endContent={<span className="text-sm text-default-400">uds.</span>}
        validate={(valor) => validarCantidad(valor, tipo, producto)}
        isInvalid={cantidadCapturada ? Boolean(errorCantidad) : undefined}
        description={
          producto && tipo && cantidadValida
            ? `El stock quedará en ${formatearUnidades(stockTrasMovimiento(producto.stockActual, tipo, Number(cantidad)))}.`
            : undefined
        }
        errorMessage={errorCantidad ?? mensajeError("Escribe la cantidad.")}
      />

      <Input
        name="referencia"
        label="Referencia"
        labelPlacement="outside-top"
        placeholder="Ej. Factura PROV-1043, VTA-1194 o Ticket TCK-0891"
        variant="bordered"
        maxLength={150}
        description="Opcional. Folio de factura, venta o ticket, o una nota breve."
      />
    </>
  );
}
