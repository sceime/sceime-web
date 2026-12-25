"use client";
import { useEffect, useState } from "react";
import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";

// Orden de los arcos: de adentro hacia afuera, como una onda.
const ARCS = ["arc-g3", "arc-b3", "arc-g2", "arc-b2", "arc-g1", "arc-b1"] as const;

/** Intro animada: engranaje completo → se recorta → circuitos → arcos → texto. Una vez por sesión. */
export default function Intro() {
  const [estado, setEstado] = useState<"oculta" | "visible" | "saliendo">("oculta");

  useEffect(() => {
    let vista = false;
    try { vista = sessionStorage.getItem("sceime-intro") === "1"; } catch {}
    if (vista) return;
    setEstado("visible");
    document.documentElement.style.overflow = "hidden";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => cerrar(), reduce ? 1200 : 4200);
    return () => clearTimeout(t);
  }, []);

  function cerrar() {
    try { sessionStorage.setItem("sceime-intro", "1"); } catch {}
    document.documentElement.style.overflow = "";
    setEstado("saliendo");
    window.dispatchEvent(new Event("sceime-intro-fin"));
  }

  if (estado === "oculta") return null;
  const p = LOGO_PARTS;
  return (
    <div className={`intro ${estado === "saliendo" ? "fuera" : ""}`} aria-hidden={estado === "saliendo"}>
      <svg viewBox={LOGO_VIEWBOX} role="img" aria-label="Logo de la SCEIME">
        {ARCS.map((k, i) => (
          <path key={k} className="i-arc" style={{ animationDelay: `${2.05 + i * 0.1}s` }} d={p[k].d} fill={p[k].fill} fillRule="evenodd" />
        ))}
        <g className="i-gear-left"><path d={p.gear.d} fill={p.gear.fill} fillRule="evenodd" transform="translate(684 0) scale(-1 1)" /></g>
        <g className="i-gear"><path d={p.gear.d} fill={p.gear.fill} fillRule="evenodd" /></g>
        <path className="i-circ" d={p.circuits.d} fill={p.circuits.fill} fillRule="evenodd" />
        <path className="i-text" d={p.text.d} fill={p.text.fill} fillRule="evenodd" />
      </svg>
      <button onClick={cerrar} className="absolute bottom-6 right-6 rounded-full bg-noche/90 px-5 py-2.5 text-sm text-tinta hover:bg-noche">
        Saltar intro
      </button>
    </div>
  );
}
