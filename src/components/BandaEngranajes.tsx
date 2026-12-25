"use client";
import { useEffect, useRef } from "react";
import { gearPath } from "@/lib/gear";

// Tren de engranajes con relación real de dientes: el grande mueve a los demás al ritmo del scroll.
const M = 7; // módulo
const TREN = [
  { z: 22, x: 0, y: 0, color: "#E84848" },
  { z: 12, color: "#E8C178", ang: -18 },
  { z: 16, color: "#8AA0F0", ang: 40 },
  { z: 10, color: "#3291C4", ang: -25 },
];

type G = { z: number; x: number; y: number; rp: number; color: string; dir: number; fase: number };
function armar(): G[] {
  const out: G[] = [];
  TREN.forEach((t, i) => {
    const rp = (M * t.z) / 2;
    if (i === 0) { out.push({ z: t.z, x: 0, y: 0, rp, color: t.color, dir: 1, fase: 0 }); return; }
    const prev = out[i - 1]; const a = ((t.ang ?? 0) * Math.PI) / 180; const d = prev.rp + rp;
    out.push({ z: t.z, x: prev.x + Math.cos(a) * d, y: prev.y + Math.sin(a) * d, rp, color: t.color, dir: -prev.dir, fase: 180 / t.z });
  });
  return out;
}
const GS = armar();

/** Transición de la portada celeste al resto de la página, con engranajes que giran engranados al bajar. */
export default function BandaEngranajes() {
  const refs = useRef<(SVGGElement | null)[]>([]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const upd = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const base = scrollY * 0.35;
        GS.forEach((g, i) => refs.current[i]?.setAttribute("transform", `translate(${g.x} ${g.y}) rotate(${g.dir * base * (GS[0].z / g.z) + g.fase})`));
      });
    };
    upd(); addEventListener("scroll", upd, { passive: true });
    return () => removeEventListener("scroll", upd);
  }, []);
  return (
    <section className="relative h-[70vh] overflow-hidden bg-gradient-to-b from-[#A9D8F2] via-[#8EC6EE] to-noche" aria-hidden="true">
      <div className="solo-oscuro pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent via-[#1B3A8C]/80 to-noche" />
      <svg viewBox="-200 -170 560 340" className="absolute -left-[8vw] top-1/2 h-[90%] -translate-y-1/2 opacity-90">
        {GS.map((g, i) => (
          <g key={i} ref={(el) => { refs.current[i] = el; }} transform={`translate(${g.x} ${g.y})`}>
            <path d={gearPath(g.z, g.rp - M * 0.9, M * 1.8)} fill="none" stroke={g.color} strokeWidth="3" strokeLinejoin="round" />
            <circle r={g.rp * 0.32} fill="none" stroke={g.color} strokeWidth="3" />
            <path d={`M0 ${-g.rp * 0.32}V${-g.rp * 0.7}M0 ${g.rp * 0.32}V${g.rp * 0.7}M${-g.rp * 0.32} 0H${-g.rp * 0.7}M${g.rp * 0.32} 0H${g.rp * 0.7}`} stroke={g.color} strokeWidth="3" opacity=".6" />
          </g>
        ))}
      </svg>
      <div className="relative mx-auto flex h-full max-w-6xl items-center justify-end px-4">
        <p className="max-w-md text-right font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight text-carbon">
          Piezas distintas que <em className="italic text-coral underline decoration-2 underline-offset-8">engranan</em>.
        </p>
      </div>
    </section>
  );
}
