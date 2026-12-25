import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Counters from "@/components/Counters";
import { HITOS, foto } from "@/lib/site";

export const metadata: Metadata = { title: "Trayectoria 2025–2026", description: "Competencias, ferias, cursos y logros de la SCEIME en 2025 y 2026." };

export default function Trayectoria() {
  return (
    <>
      <PageHead titulo="Nuestra" acento="trayectoria" kicker="2025 — 2026" color="#E84848" texto="Memoria de actividades: competencias, divulgación, formación y comunidad." />
      <div className="mx-auto max-w-6xl px-4"><Counters /></div>
      <ol className="relative mx-auto mt-16 max-w-3xl px-4">
        <span className="absolute bottom-0 left-[27px] top-0 w-px bg-borde md:left-1/2" aria-hidden="true" />
        {HITOS.map((h, i) => (
          <li key={i} className={`reveal relative mb-10 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
            <span className={`absolute left-[20px] top-2 h-4 w-4 rotate-45 border-2 border-celeste bg-noche md:top-2 ${i % 2 ? "md:-left-2" : "md:left-auto md:-right-2"}`} aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral">{h.fecha} · {h.eje}</p>
            <h2 className="mt-1 text-xl">{h.titulo}</h2>
            {h.sello && <p className="mt-2 inline-block rounded-full bg-celeste px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white">{h.sello}</p>}
            <p className="mt-1 text-xs text-gris">{h.lugar}</p>
            <p className="mt-2 text-sm text-gris">{h.texto}</p>
            {h.foto && <img src={foto(h.foto)} alt={h.titulo} loading="lazy" className="mt-4 h-48 w-full rounded-xl object-cover" />}
          </li>
        ))}
      </ol>
    </>
  );
}
