"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALERIA } from "@/lib/site";
import Foto from "./Foto";

const COLORES = ["#E84848", "#E8C178", "#8AA0F0", "#5FD3B0", "#3291C4"];

/** Galería en tres columnas que se desplazan a distinta velocidad. Solo se animan transformaciones (fluido). */
export default function Galeria() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      [-110, 80, -50].forEach((d, k) =>
        gsap.fromTo(`.gcol-${k}`, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: sec.current, start: "top bottom", end: "bottom top", scrub: 0.5 } }));
      gsap.utils.toArray<HTMLElement>(".gfoto").forEach((el) =>
        gsap.from(el, { y: 80, scale: 0.92, opacity: 0, rotation: gsap.utils.random(-4, 4), duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
    }, sec);
    return () => ctx.revert();
  }, []);
  const cols = [0, 1, 2].map((c) => GALERIA.map((g, i) => ({ ...g, i })).filter((g) => g.i % 3 === c));
  return (
    <section ref={sec} className="relative overflow-hidden py-28">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4">
        <div>
          <p className="kicker text-oro">La SCEIME en acción</p>
          <h2 className="titulo-scroll mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">Lo que hacemos, <em className="acento text-oro">en fotos</em>.</h2>
        </div>
        <p className="max-w-sm text-gris">Talleres, competencias, ferias y convivencias de la gestión 2025 y 2026.</p>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-3">
        {cols.map((col, k) => (
          <div key={k} className={`gcol-${k} space-y-4 will-change-transform ${k === 2 ? "hidden md:block" : ""}`}>
            {col.map((g) => (
              <figure key={g.f} className="gfoto group relative overflow-hidden rounded-2xl border border-borde bg-panel">
                <Foto f={g.f} alt={g.alt} className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-transparent p-4 text-sm text-white transition-transform duration-500 group-hover:translate-y-0">
                  <span className="mb-1 block h-[2px] w-8" style={{ background: COLORES[g.i % COLORES.length] }} />{g.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
