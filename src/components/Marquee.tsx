import { ALIADOS } from "@/lib/site";

/** Cinta infinita con los aliados. */
export default function Marquee() {
  const fila = [...ALIADOS, ...ALIADOS];
  return (
    <div className="marquee relative overflow-hidden border-y border-borde py-6" aria-label={`Aliados: ${ALIADOS.join(", ")}`}>
      <div className="marquee-track flex w-max gap-12">
        {fila.map((a, i) => (
          <span key={i} aria-hidden={i >= ALIADOS.length} className="flex items-center gap-12 font-display text-2xl font-semibold text-gris">
            {a}<svg viewBox="0 0 100 100" className="h-4 w-4"><path d="M50 4 90 27 90 73 50 96 10 73 10 27Z" fill="none" stroke="#3291C4" strokeWidth="12" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
