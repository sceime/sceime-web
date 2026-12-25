import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Tilt from "@/components/Tilt";
import { INVESTIGACIONES, AUTORES_INFOMATRIX, SEMINARIOS, foto } from "@/lib/site";

export const metadata: Metadata = { title: "Proyectos", description: "Investigación aplicada, competencias y seminarios de la SCEIME." };

export default function Proyectos() {
  return (
    <>
      <PageHead titulo="Nuestros" acento="proyectos" kicker="Investigación y competencias" color="#8AA0F0" texto={`Investigación aplicada presentada en Infomatrix 2026 por ${AUTORES_INFOMATRIX}.`} />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-3">
        {INVESTIGACIONES.map((r) => (
          <Tilt key={r.titulo} className="reveal">
            <article className="h-full border border-borde bg-panel p-7">
              <h2 className="text-xl leading-snug">{r.titulo}</h2>
              <p className="mt-3 text-sm text-gris">{r.texto}</p>
              <p className="mt-5 inline-block rounded-md border border-celeste/60 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-coral">{r.dato}</p>
            </article>
          </Tilt>
        ))}
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl gap-4 px-4 md:grid-cols-2">
        <img src={foto("infomatrix 2026 premios")} alt="Miembros premiados en Infomatrix 2026" loading="lazy" className="h-72 w-full rounded-2xl object-cover" />
        <img src={foto("infomatrix 2026 stand")} alt="Proyectos en el stand de Infomatrix 2026" loading="lazy" className="h-72 w-full rounded-2xl object-cover" />
      </div>
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="titulo-scroll text-4xl">Nuestras <em className="acento text-coral">competencias</em></h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <figure className="reveal"><img src={foto("barc 2026")} alt="Equipo en BARC 2026" loading="lazy" className="h-72 w-full rounded-2xl object-cover" /><figcaption className="mt-3"><span className="font-semibold">BARC 2026</span><span className="block text-sm text-gris">Bolivian Aerospace Rocketry Challenge, con sedes en La Paz y Sucre (15 y 16 de agosto de 2026).</span></figcaption></figure>
          <figure className="reveal"><img src={foto("hr fest equipo 2")} alt="Equipo de la SCEIME en HR FEST 2026" loading="lazy" className="h-72 w-full rounded-2xl object-cover" /><figcaption className="mt-3"><span className="font-semibold">HR FEST 2026</span><span className="block text-sm text-gris">La SCEIME, Student Branch Ambassador de la conferencia internacional de robótica humanoide.</span></figcaption></figure>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="titulo-scroll text-4xl">MecaFest 2026 · <em className="acento text-lavanda">seminarios</em></h2>
        <ul className="mt-6 divide-y divide-borde border-y border-borde">
          {SEMINARIOS.map((s) => (
            <li key={s.dia} className="grid gap-1 py-5 md:grid-cols-[110px_1fr_auto] md:items-center"><span className="font-display text-xl italic text-lavanda">{s.dia}</span><span className="font-semibold">{s.titulo}</span><span className="text-sm text-gris">{s.ponente}</span></li>
          ))}
        </ul>
      </section>
    </>
  );
}
