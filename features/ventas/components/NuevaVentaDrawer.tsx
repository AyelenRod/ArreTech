"use client";

import {
  Alert,
  Autocomplete,
  AutocompleteItem,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@heroui/react";
import { useMemo, useRef, useState } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { Cliente } from "@/features/clientes/types";
import type { Producto } from "@/features/inventario/types";
import { formatearMoneda } from "@/lib/format";
import { crearVenta, recargarProductos } from "../services/ventas.actions";
import type { LineaCarrito, Venta } from "../types";
import {
  ETIQUETA_MOSTRADOR,
  aNuevaVenta,
  agregarAlCarrito,
  calcularCarrito,
  calcularTotalEstimado,
  cambiarCantidad,
  contarPiezas,
  estaAgotado,
  quitarDelCarrito,
} from "../utils";
import { CarritoVenta } from "./CarritoVenta";

const CLAVE_MOSTRADOR = "mostrador";

interface NuevaVentaDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
  onRegistrada: (venta: Venta) => void;
  onProductosActualizados: (productos: Producto[]) => void;
  /** `null` si no se pudo consultar el catálogo. */
  productos: Producto[] | null;
  clientes: Cliente[] | null;
}

export function NuevaVentaDrawer({ abierto, onCerrar, ...props }: NuevaVentaDrawerProps) {
  const [enviando, setEnviando] = useState(false);

  return (
    <Drawer
      isOpen={abierto}
      onOpenChange={(abrir) => !abrir && onCerrar()}
      placement="right"
      size="lg"
      isDismissable={!enviando}
      isKeyboardDismissDisabled={enviando}
      hideCloseButton={enviando}
    >
      <DrawerContent>
        <FormularioVenta {...props} enviando={enviando} onEnviando={setEnviando} onCerrar={onCerrar} />
      </DrawerContent>
    </Drawer>
  );
}

interface FormularioVentaProps extends Omit<NuevaVentaDrawerProps, "abierto"> {
  enviando: boolean;
  onEnviando: (enviando: boolean) => void;
}

/** Vive dentro del drawer: el carrito se reinicia cada vez que se cierra. */
function FormularioVenta({
  productos,
  clientes,
  enviando,
  onEnviando,
  onCerrar,
  onRegistrada,
  onProductosActualizados,
}: FormularioVentaProps) {
  const [clienteUuid, setClienteUuid] = useState(CLAVE_MOSTRADOR);
  const [carrito, setCarrito] = useState<LineaCarrito[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [productoElegido, setProductoElegido] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const enviandoRef = useRef(false);

  const lineas = useMemo(() => calcularCarrito(carrito, productos ?? []), [carrito, productos]);
  const totalEstimado = calcularTotalEstimado(lineas);
  const piezas = contarPiezas(lineas);
  const hayErrores = lineas.some((linea) => linea.error);
  const puedeConfirmar = productos !== null && lineas.length > 0 && !hayErrores && !enviando;

  const opcionesCliente = useMemo(
    () => [
      { valor: CLAVE_MOSTRADOR, etiqueta: `${ETIQUETA_MOSTRADOR} (sin cliente)` },
      ...(clientes ?? []).map((cliente) => ({ valor: cliente.uuid, etiqueta: cliente.nombre })),
    ],
    [clientes],
  );
  const agotados = useMemo(
    () => (productos ?? []).filter(estaAgotado).map((producto) => producto.uuid),
    [productos],
  );
  const nombreCliente = opcionesCliente.find((opcion) => opcion.valor === clienteUuid)?.etiqueta ?? ETIQUETA_MOSTRADOR;

  const agregar = (productoUuid: string) => {
    const producto = productos?.find((p) => p.uuid === productoUuid);
    if (producto && !estaAgotado(producto)) setCarrito((actual) => agregarAlCarrito(actual, producto));
    setProductoElegido(productoUuid);
    setBusqueda("");
  };

  const actualizarStock = async () => {
    const resultado = await recargarProductos();
    if (resultado.estado === "ok") onProductosActualizados(resultado.datos);
  };

  const registrar = async () => {
    if (enviandoRef.current) return;
    enviandoRef.current = true;
    onEnviando(true);
    setError(null);
    try {
      const resultado = await crearVenta(
        aNuevaVenta(clienteUuid === CLAVE_MOSTRADOR ? null : clienteUuid, carrito),
      );
      if (resultado.ok) {
        void actualizarStock();
        onRegistrada(resultado.datos);
        onCerrar();
        return;
      }
      setError(resultado.mensaje);
      await actualizarStock();
    } catch {
      setError("No se pudo registrar la venta. Revisa tu conexión e intenta de nuevo.");
    } finally {
      enviandoRef.current = false;
      onEnviando(false);
    }
  };

  return (
    <>
      <DrawerHeader className="flex flex-col gap-1">
        <span>Nueva venta</span>
        <span className="text-sm font-normal text-default-500">
          Venta directa de mostrador. Una vez registrada no se puede editar ni cancelar.
        </span>
      </DrawerHeader>

      <DrawerBody className="gap-5">
        {error && <Alert color="danger" title="No se registró la venta" description={error} />}
        {productos === null && (
          <Alert
            color="warning"
            title="No se pudo cargar el catálogo"
            description="Sin la lista de productos no es posible armar la venta. Cierra y vuelve a intentarlo."
          />
        )}
        {clientes === null && (
          <Alert
            color="warning"
            title="No se pudo cargar la lista de clientes"
            description="Puedes registrar la venta como venta de mostrador."
          />
        )}

        <Autocomplete
          label="Cliente"
          labelPlacement="outside"
          placeholder="Busca un cliente"
          variant="bordered"
          defaultItems={opcionesCliente}
          selectedKey={clienteUuid}
          onSelectionChange={(clave) => setClienteUuid(clave ? String(clave) : CLAVE_MOSTRADOR)}
          isDisabled={enviando}
          description="Opcional. Déjalo como venta de mostrador si el cliente no está registrado."
          listboxProps={{ emptyContent: "No hay clientes que coincidan." }}
        >
          {(opcion) => (
            <AutocompleteItem key={opcion.valor} textValue={opcion.etiqueta}>
              {opcion.etiqueta}
            </AutocompleteItem>
          )}
        </Autocomplete>

        <Autocomplete
          label="Agregar producto"
          labelPlacement="outside"
          placeholder="Busca por nombre"
          variant="bordered"
          defaultItems={productos ?? []}
          disabledKeys={agotados}
          selectedKey={productoElegido}
          onOpenChange={(abierta) => abierta && setProductoElegido(null)}
          inputValue={busqueda}
          onInputChange={setBusqueda}
          onSelectionChange={(clave) => clave && agregar(String(clave))}
          isDisabled={enviando || productos === null}
          description="Si eliges un producto que ya está en el carrito, se suma una unidad."
          listboxProps={{ emptyContent: "No hay productos que coincidan." }}
        >
          {(producto) => (
            <AutocompleteItem
              key={producto.uuid}
              textValue={producto.nombre}
              description={
                estaAgotado(producto)
                  ? `${formatearMoneda(producto.precio)} · Agotado`
                  : `${formatearMoneda(producto.precio)} · Stock: ${producto.stockActual}`
              }
            >
              {producto.nombre}
            </AutocompleteItem>
          )}
        </Autocomplete>

        <CarritoVenta
          lineas={lineas}
          totalEstimado={totalEstimado}
          bloqueado={enviando}
          onCambiarCantidad={(uuid, cantidad) => setCarrito((actual) => cambiarCantidad(actual, uuid, cantidad))}
          onQuitar={(uuid) => setCarrito((actual) => quitarDelCarrito(actual, uuid))}
        />
      </DrawerBody>

      <DrawerFooter className="flex-wrap">
        <Button variant="light" onPress={onCerrar} isDisabled={enviando}>
          Cancelar
        </Button>
        <Button
          color="primary"
          onPress={() => setConfirmando(true)}
          isDisabled={!puedeConfirmar}
          isLoading={enviando}
          className="font-semibold"
        >
          Registrar venta
        </Button>
      </DrawerFooter>

      <ConfirmModal
        abierto={confirmando}
        titulo="¿Registrar la venta?"
        descripcion={
          <div className="flex flex-col gap-2">
            <p>
              Se descontarán del inventario {piezas} {piezas === 1 ? "pieza" : "piezas"} para{" "}
              <span className="font-semibold text-default-900">{nombreCliente}</span>.
            </p>
            <p>
              Total estimado:{" "}
              <span className="whitespace-nowrap font-semibold text-default-900">{formatearMoneda(totalEstimado)}</span>.
              El total final lo calcula el sistema.
            </p>
            <p>La venta es definitiva: no se puede editar ni cancelar.</p>
          </div>
        }
        textoConfirmar="Registrar venta"
        onConfirmar={registrar}
        onCerrar={() => setConfirmando(false)}
      />
    </>
  );
}
