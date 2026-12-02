"use client";

import { Alert, Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useState } from "react";

interface ConfirmModalProps {
  abierto: boolean;
  titulo: string;
  descripcion: React.ReactNode;
  textoConfirmar: string;
  tono?: "primario" | "peligro";
  onConfirmar: () => void | Promise<void>;
  onCerrar: () => void;
}

export function ConfirmModal({
  abierto,
  titulo,
  descripcion,
  textoConfirmar,
  tono = "primario",
  onConfirmar,
  onCerrar,
}: ConfirmModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [procesando, setProcesando] = useState(false);

  const cerrar = () => {
    setError(null);
    onCerrar();
  };

  const confirmar = async () => {
    setError(null);
    setProcesando(true);
    try {
      await onConfirmar();
      cerrar();
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No se pudo completar la acción. Intenta de nuevo.");
    } finally {
      setProcesando(false);
    }
  };

  return (
    <Modal
      isOpen={abierto}
      onOpenChange={(abrir) => !abrir && cerrar()}
      placement="center"
      isDismissable={!procesando}
      isKeyboardDismissDisabled={procesando}
      hideCloseButton={procesando}
    >
      <ModalContent>
        <ModalHeader>{titulo}</ModalHeader>
        <ModalBody>
          <div className="text-sm text-default-600">{descripcion}</div>
          {error && <Alert color="danger" title="No se pudo completar" description={error} />}
        </ModalBody>
        <ModalFooter className="flex-wrap">
          <Button variant="light" onPress={cerrar} isDisabled={procesando}>
            Cancelar
          </Button>
          <Button
            color={tono === "peligro" ? "danger" : "primary"}
            onPress={confirmar}
            isLoading={procesando}
            className="font-semibold"
          >
            {textoConfirmar}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
