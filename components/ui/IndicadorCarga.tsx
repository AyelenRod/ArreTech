"use client";

import { Spinner } from "@heroui/react";

export function IndicadorCarga({ mensaje }: { mensaje: string }) {
  return <Spinner className="m-auto py-16" label={mensaje} />;
}
