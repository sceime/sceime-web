"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HITOS, foto } from "@/lib/site";
import { gearPath } from "@/lib/gear";

/** Línea de tiempo horizontal: al bajar, las tarjetas avanzan y el engranaje gira. */
export default function Timeline() {
  const sec = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mq = matchMedia("(min-width: 768px)");
    if (!mq.matches) return;
    const ctx = gsap.context(() => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth + 64;
      gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.to(".tl-gear", { rotation: 540, ease: "none", transformOrigin: "50% 50%", scrollTrigger: { trigger: sec.current, start: "top top", end: () => `+=${dist()}`, scrub: 0.6 } });
      gsap.to(".tl-barra", { scaleX: 1, ease: "none", transformOrigin: "0 50%", scrollTrigger: { trigger: sec.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sec} className="relative overflow-hidden bg-panel/40 py-16 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="mx-auto mb-8 flex w-full max-w-6xl items-end justify-between gap-6 px-4">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">2025 — 2026</p>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Dos años en movimiento</h2>
        </div>
        <svg viewBox="-120 -120 240 240" className="tl-gear hidden h-28 w-28 shrink-0 md:block" aria-hidden="true">
          <path d={gearPath(16, 92, 18)} fill="none" stroke="#3291C4" strokeWidth="6" />
          <circle r="30" fill="none" stroke="#105F7D" strokeWidth="6" />
        </svg>
      </div>
      <div className="mx-auto mb-6 hidden h-0.5 w-full max-w-6xl px-4 md:block"><div className="tl-barra h-full scale-x-0 bg-celeste" /></div>
      <div ref={track} className="flex gap-5 overflow-x-auto px-4 pb-4 md:overflow-visible md:pl-[max(1rem,calc((100vw-72rem)/2+1rem))]">
        {HITOS.map((h, i) => (
          <article key={i} className="group relative w-[78vw] max-w-[340px] shrink-0 overflow-hidden rounded-2xl border border-borde bg-noche p-6 transition-colors hover:border-celeste md:w-[340px]">
            {h.foto && (
              <div className="-mx-6 -mt-6 mb-5 h-40 overflow-hidden">
                <img src={foto(h.foto)} alt={h.titulo} loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-celeste">{h.fecha}</span>
              <span className="rounded-full border border-borde px-2.5 py-0.5 text-[11px] text-gris">{h.eje}</span>
            </div>
            {h.sello && <p className="mt-4 inline-block rounded-md bg-celeste px-2 py-1 font-display text-xs font-bold tracking-wider text-noche">{h.sello}</p>}
            <h3 className="mt-4 text-xl font-bold leading-snug">{h.titulo}</h3>
            <p className="mt-1 text-xs text-gris">{h.lugar}</p>
            <p className="mt-3 text-sm text-gris">{h.texto}</p>
            <span className="absolute bottom-5 right-6 font-display text-5xl font-bold text-borde transition-colors group-hover:text-acero">{String(i + 1).padStart(2, "0")}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
