import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Ejemplo from "@/components/Ejemplo";
import { COMUNICADOS } from "@/lib/site";

export const metadata: Metadata = { title: "Comunicados", description: "Noticias, convocatorias y avisos oficiales de la SCEIME." };

export default function Comunicados() {
  return (
    <>
      <PageHead titulo="Lo" acento="último" kicker="Comunicados" color="#3291C4" texto="Noticias, convocatorias y avisos oficiales." />
      <div className="mx-auto max-w-3xl space-y-4 px-4">
        {COMUNICADOS.map((c) => (
          <article key={c.id} id={c.id} className="reveal grid overflow-hidden rounded-2xl border border-borde bg-panel sm:grid-cols-[200px_1fr]">
            {c.imagen ? <img src={c.imagen} alt="" loading="lazy" decoding="async" className="h-48 w-full object-cover sm:h-full" /> : <div className="hidden bg-[linear-gradient(135deg,#3291C4,#105F7D)] sm:block" />}
            <div className="p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-celeste">{c.fecha}</p>
              <h2 className="mt-2 text-2xl leading-snug">{c.titulo}{c.ejemplo && <Ejemplo />}</h2>
              <p className="mt-2 text-gris">{c.texto}</p>
              {c.enlace && <a href={c.enlace} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.18em] text-celeste hover:underline">Leer en la página de la carrera ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
