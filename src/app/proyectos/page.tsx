import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Tilt from "@/components/Tilt";
import RocketScroll from "@/components/RocketScroll";
import { INVESTIGACIONES, AUTORES_INFOMATRIX, SEMINARIOS } from "@/lib/site";

export const metadata: Metadata = { title: "Proyectos", description: "Investigación aplicada, cohetería experimental y seminarios de la SCEIME." };

export default function Proyectos() {
  return (
    <>
      <PageHead titulo="Proyectos" texto={`Investigación aplicada presentada en Infomatrix 2026 por ${AUTORES_INFOMATRIX}.`} />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-3">
        {INVESTIGACIONES.map((r) => (
          <Tilt key={r.titulo} className="reveal">
            <article className="h-full border border-borde bg-panel p-7">
              <h2 className="text-xl font-bold leading-snug">{r.titulo}</h2>
              <p className="mt-3 text-sm text-gris">{r.texto}</p>
              <p className="mt-5 inline-block rounded-md border border-celeste/60 px-3 py-1 font-display text-sm font-semibold text-celeste">{r.dato}</p>
            </article>
          </Tilt>
        ))}
      </div>
      <div className="mt-16"><RocketScroll /></div>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="titulo-scroll text-3xl font-bold">MecaFest 2026 · Seminarios</h2>
        <ul className="mt-6 divide-y divide-borde border-y border-borde">
          {SEMINARIOS.map((s) => (
            <li key={s.dia} className="grid gap-1 py-5 md:grid-cols-[110px_1fr_auto] md:items-center"><span className="font-display font-bold text-celeste">{s.dia}</span><span className="font-semibold">{s.titulo}</span><span className="text-sm text-gris">{s.ponente}</span></li>
          ))}
        </ul>
      </section>
    </>
  );
}
