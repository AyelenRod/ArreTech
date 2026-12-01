interface TarjetaProps {
  titulo: string;
  icono: React.ReactNode;
  children: React.ReactNode;
}

export function Tarjeta({ titulo, icono, children }: TarjetaProps) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-xl border border-default-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-3 text-base font-semibold text-default-900">
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700 [&_svg]:size-5"
          aria-hidden
        >
          {icono}
        </span>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

export function Dato({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-default-500">{etiqueta}</span>
      <div className="whitespace-pre-line break-words text-sm text-default-900">{children}</div>
    </div>
  );
}
