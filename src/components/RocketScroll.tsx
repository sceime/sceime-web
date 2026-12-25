"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COHETERIA } from "@/lib/site";

/** Cohete que despega con el scroll; la estela y las cifras de la cohetería aparecen a su paso. */
export default function RocketScroll() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.7 } });
      tl.fromTo(".cohete", { yPercent: 70 }, { yPercent: -120, ease: "power2.in" }, 0)
        .fromTo(".estela", { scaleY: 0 }, { scaleY: 1, ease: "power2.in" }, 0)
        .from(".coh-card", { x: 60, opacity: 0, stagger: 0.25, ease: "power2.out", duration: 0.3 }, 0.1)
        .fromTo(".altimetro", { textContent: 0 }, { textContent: 3600, snap: { textContent: 50 }, ease: "power2.in" }, 0);
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(16,95,125,.35),transparent_60%)]" />
        {[...Array(40)].map((_, k) => (
          <span key={k} className="absolute h-0.5 w-0.5 rounded-full bg-cielo/70" style={{ left: `${(k * 37) % 100}%`, top: `${(k * 53) % 100}%`, opacity: 0.3 + ((k * 7) % 10) / 15 }} />
        ))}
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto h-[80vh] w-40">
            <div className="estela absolute bottom-0 left-1/2 h-full w-6 origin-bottom -translate-x-1/2 bg-gradient-to-t from-transparent via-celeste/30 to-cielo/60 blur-md" />
            <svg viewBox="0 0 120 360" className="cohete absolute left-1/2 top-1/2 h-72 -translate-x-1/2" aria-hidden="true">
              <g className="llama"><path d="M44 300 Q60 360 76 300 Z" fill="#CFEAF7" /><path d="M50 300 Q60 336 70 300 Z" fill="#3291C4" /></g>
              <path d="M60 10 C88 50 92 110 92 160 L92 290 L28 290 L28 160 C28 110 32 50 60 10 Z" fill="#E8EEF6" />
              <path d="M60 10 C76 32 84 60 88 90 L32 90 C36 60 44 32 60 10 Z" fill="#105F7D" />
              <circle cx="60" cy="140" r="14" fill="#0E4656" stroke="#3291C4" strokeWidth="4" />
              <path d="M28 220 L4 290 L28 290 Z M92 220 L116 290 L92 290 Z" fill="#3291C4" />
              <rect x="40" y="288" width="40" height="14" rx="3" fill="#636363" />
            </svg>
          </div>
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">COHETERÍA EXPERIMENTAL</p>
            <h2 className="mt-2 text-4xl font-bold md:text-5xl">Diseñamos, fabricamos y lanzamos</h2>
            <p className="mt-3 font-display text-lg text-gris">Despegamos desde <span className="altimetro text-tinta">3600</span> m s. n. m., en La Paz</p>
            <div className="mt-6 space-y-4">
              {COHETERIA.map((c) => (
                <div key={c.titulo} className="coh-card rounded-2xl border border-borde bg-noche/80 p-6 backdrop-blur">
                  <h3 className="text-2xl font-bold">{c.titulo}</h3>
                  <p className="mt-2 text-gris">{c.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
