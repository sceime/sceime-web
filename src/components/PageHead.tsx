/** Encabezado de página interna: antetítulo de color y título con una palabra en cursiva. */
export default function PageHead({ titulo, acento, texto, kicker, color = "#E84848" }: { titulo: string; acento?: string; texto?: string; kicker?: string; color?: string }) {
  return (
    <div className="relative overflow-hidden">
      <div className="estrellas pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full opacity-30 blur-0" style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }} />
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-20">
        <p className="kicker" style={{ color }}>{kicker ?? "SCEIME · UMSA"}</p>
        <h1 className="titulo-scroll mt-4 text-[clamp(2.8rem,6vw,5rem)] leading-[1]">
          {titulo}{acento && <> <em className="acento" style={{ color }}>{acento}</em></>}.
        </h1>
        {texto && <p className="mt-5 max-w-2xl text-lg text-gris">{texto}</p>}
      </div>
    </div>
  );
}
