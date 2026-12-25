"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PILARES } from "@/lib/site";
import { gearPath } from "@/lib/gear";

const COLOR = ["#E84848", "#E8C178", "#8AA0F0", "#5FD3B0", "#3291C4"];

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
          <path d={gearPath(30, 170, 18)} style={{ fill: "var(--color-panel)", stroke: "var(--color-borde)" }} strokeWidth="2" />
          <circle r="70" style={{ fill: "var(--color-noche)", stroke: COLOR[i] }} strokeWidth="3" />
          <circle r="12" fill={COLOR[i]} />
          {PILARES.map((p, k) => {
            const a = (k * 360) / n - 90;
            return (
              <g key={p.titulo} transform={`rotate(${a + 90})`}>
                <path d="M-34 -168 L-26 -214 L26 -214 L34 -168 Z" fill={COLOR[k]} opacity={k === i ? 1 : 0.35} style={{ transition: "opacity .4s" }} />
                <text y="-120" textAnchor="middle" style={{ fill: k === i ? COLOR[k] : "var(--color-gris)", transition: "fill .4s" }} fontFamily="Fraunces Variable, serif" fontStyle="italic" fontSize="26">{String(k + 1).padStart(2, "0")}</text>
              </g>
            );
          })}
        </g>
        <path d="M-12 -228 L12 -228 L0 -210 Z" fill={COLOR[i]} />
      </svg>
      <div>
        <p className="kicker text-menta">Cinco pilares</p>
        <h2 className="titulo-scroll mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">Lo que nos <em className="acento text-menta">sostiene</em>.</h2>
        <div className="mt-8 space-y-1" role="tablist" aria-label="Pilares de la SCEIME">
          {PILARES.map((p, k) => (
            <button key={p.titulo} role="tab" aria-selected={k === i} onClick={() => setI(k)}
              style={{ borderColor: k === i ? COLOR[k] : "transparent" }} className={`block w-full rounded-xl border-l-2 px-5 py-4 text-left transition-all ${k === i ? "bg-panel" : "hover:bg-panel/60"}`}>
              <span className={`font-display text-2xl ${k === i ? "text-tinta" : "text-gris"}`}><span className="mr-3 font-mono text-xs" style={{ color: COLOR[k] }}>{String(k + 1).padStart(2, "0")}</span>{p.titulo}</span>
              <span className={`grid transition-all duration-500 ${k === i ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><span className="overflow-hidden text-sm text-gris">{p.texto}</span></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
