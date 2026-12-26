import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { SITE, DIRECTIVA, DIRECTIVA_FUENTE, CARRERAS, foto } from "@/lib/site";

export const metadata: Metadata = { title: "Nosotros", description: "Quiénes somos y directiva de la SCEIME." };

export default function Nosotros() {
  return (
    <>
      <PageHead titulo="Quiénes" acento="somos" kicker="Nosotros" color="#5FD3B0" texto={`${SITE.nombre}: estudiantes de ${CARRERAS.map((c) => c.nombre.replace("Ingeniería ", "")).join(", ")} de la ${SITE.universidad}, con sede en el ${SITE.sede}.`} />
      <div className="mx-auto max-w-6xl px-4">
        <div className="foto-revela mb-6 overflow-hidden rounded-3xl"><img src={foto("grupo sceime")} alt="Miembros de la SCEIME" className="h-[55vh] w-full object-cover" /></div>
        <div className="mb-14 grid gap-4 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl"><img src={foto("taller iime")} alt="Taller del IIME, sede de la SCEIME" loading="lazy" className="h-64 w-full object-cover" /><figcaption className="mt-2 text-sm text-gris">Taller del IIME, Campus de Cota Cota.</figcaption></figure>
          <figure className="overflow-hidden rounded-2xl"><img src={foto("bienvenida nuevos miembros")} alt="Bienvenida a nuevos miembros" loading="lazy" className="h-64 w-full object-cover" /><figcaption className="mt-2 text-sm text-gris">Bienvenida a nuevos miembros, agosto de 2026.</figcaption></figure>
        </div>
        <h2 className="text-4xl">Mesa directiva <em className="acento text-celeste">2027</em></h2>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gris">{DIRECTIVA_FUENTE}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTIVA.map((d) => (
            <div key={d.cargo} className="rounded-xl border border-borde bg-panel p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-celeste">{d.cargo}</p>
              <p className="mt-1 font-display text-xl">{d.nombre || <span className="text-gris">Por designar</span>}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
