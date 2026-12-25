"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALERIA, foto } from "@/lib/site";

/** Galería en tres columnas que se desplazan a distinta velocidad con el scroll. */
export default function Galeria() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      [-120, 90, -60].forEach((d, k) =>
        gsap.fromTo(`.gcol-${k}`, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: sec.current, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.utils.toArray<HTMLElement>(".gfoto").forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 24px)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: true } }));
    }, sec);
    return () => ctx.revert();
  }, []);
  const cols = [0, 1, 2].map((c) => GALERIA.filter((_, i) => i % 3 === c));
  return (
    <section ref={sec} className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">LA SCEIME EN ACCIÓN</p>
        <h2 className="titulo-scroll mt-2 text-4xl font-bold md:text-5xl">Lo que hacemos, en fotos</h2>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-3">
        {cols.map((col, k) => (
          <div key={k} className={`gcol-${k} space-y-4 ${k === 2 ? "hidden md:block" : ""}`}>
            {col.map((g) => (
              <figure key={g.f} className="gfoto group relative overflow-hidden rounded-2xl">
                <img src={foto(g.f)} alt={g.alt} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-noche/95 to-transparent p-4 text-sm transition-transform duration-500 group-hover:translate-y-0">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
