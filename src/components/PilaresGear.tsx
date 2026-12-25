"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PILARES } from "@/lib/site";
import { gearPath } from "@/lib/gear";

/** Engranaje selector: cada diente grande es un pilar. Gira solo y también se elige con clic. */
export default function PilaresGear() {
  const [i, setI] = useState(0);
  const gear = useRef<SVGGElement>(null);
  const pausa = useRef(false);
  const n = PILARES.length;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { gear.current?.setAttribute("transform", `rotate(${-i * (360 / n)})`); return; }
    gsap.to(gear.current, { rotation: -i * (360 / n), svgOrigin: "0 0", duration: 1.1, ease: "elastic.out(1, 0.7)" });
  }, [i, n]);
  useEffect(() => {
    const t = setInterval(() => { if (!pausa.current) setI((v) => (v + 1) % n); }, 4000);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2" onPointerEnter={() => (pausa.current = true)} onPointerLeave={() => (pausa.current = false)}>
      <svg viewBox="-230 -230 460 460" className="mx-auto w-full max-w-md" aria-hidden="true">
        <g ref={gear}>
          <path d={gearPath(30, 170, 18)} fill="#111A2E" stroke="#1E2A44" strokeWidth="2" />
          <circle r="70" fill="#0A0F1E" stroke="#105F7D" strokeWidth="3" />
          {PILARES.map((p, k) => {
            const a = (k * 360) / n - 90;
            return (
              <g key={p.titulo} transform={`rotate(${a + 90})`}>
                <path d="M-34 -168 L-26 -214 L26 -214 L34 -168 Z" fill={k === i ? "#3291C4" : "#105F7D"} style={{ transition: "fill .4s" }} />
                <text y="-120" textAnchor="middle" fill={k === i ? "#E8EEF6" : "#9AA6B8"} fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="20" style={{ transition: "fill .4s" }}>{String(k + 1).padStart(2, "0")}</text>
              </g>
            );
          })}
        </g>
        <path d="M-12 -228 L12 -228 L0 -210 Z" fill="#CFEAF7" />
      </svg>
      <div>
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">CINCO PILARES</p>
        <div className="mt-4 space-y-2" role="tablist" aria-label="Pilares de la SCEIME">
          {PILARES.map((p, k) => (
            <button key={p.titulo} role="tab" aria-selected={k === i} onClick={() => setI(k)}
              className={`block w-full rounded-xl border px-5 py-4 text-left transition-all ${k === i ? "border-celeste bg-panel" : "border-transparent hover:bg-panel/60"}`}>
              <span className={`font-display text-2xl font-bold ${k === i ? "text-tinta" : "text-gris"}`}>{p.titulo}</span>
              <span className={`grid transition-all duration-500 ${k === i ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><span className="overflow-hidden text-sm text-gris">{p.texto}</span></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
