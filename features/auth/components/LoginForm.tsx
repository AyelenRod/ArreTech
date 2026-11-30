"use client";

import { Alert, Button, Checkbox, Form, Input } from "@heroui/react";
import { ArrowRight, Mail } from "lucide-react";
import { useState, useTransition } from "react";
import { iniciarSesion } from "../services/auth.actions";
import { CampoContrasena } from "./CampoContrasena";
import { clasesCampo } from "./clasesCampo";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [enviando, iniciarEnvio] = useTransition();

  const enviar = (evento: React.FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    setError(null);
    iniciarEnvio(async () => {
      const resultado = await iniciarSesion({
        correo: String(datos.get("correo")).trim(),
        contrasena: String(datos.get("contrasena")),
        recordar: datos.has("recordar"),
      });
      if (resultado?.error) setError(resultado.error);
    });
  };

  return (
    <Form validationBehavior="native" onSubmit={enviar} className="flex flex-col items-stretch gap-4">
      {error && <Alert color="danger" title="No se pudo iniciar sesión" description={error} />}

      <Input
        name="correo"
        type="email"
        label="Correo Electrónico"
        labelPlacement="outside-top"
        placeholder="nombre@arretech.com"
        autoComplete="username"
        variant="bordered"
        radius="lg"
        isRequired
        errorMessage="Ingresa un correo válido."
        classNames={clasesCampo}
        startContent={<Mail className="size-4 shrink-0 text-default-400" aria-hidden />}
      />

      <CampoContrasena />

      <Checkbox name="recordar" defaultSelected size="sm" radius="sm" classNames={{ label: "text-xs text-default-600" }}>
        Recordar sesión en este equipo
      </Checkbox>

      <Button
        type="submit"
        color="primary"
        radius="lg"
        className="h-10 font-semibold"
        isLoading={enviando}
        endContent={enviando ? undefined : <ArrowRight className="size-4" aria-hidden />}
      >
        Ingresar al Sistema
      </Button>
    </Form>
  );
}
