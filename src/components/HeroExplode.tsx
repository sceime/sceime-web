"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";
import { SITE } from "@/lib/site";
import CircuitField from "./CircuitField";

// Cada pieza del logo: profundidad para el parallax del mouse y hacia dónde sale en la vista explosionada.
const PIEZAS = [
  { id: "arc-g1", depth: 10, ex: { x: -200, y: 40, r: -10 } },
  { id: "arc-g2", depth: 16, ex: { x: -150, y: 30, r: -7 } },
  { id: "arc-g3", depth: 22, ex: { x: -100, y: 20, r: -4 } },
  { id: "arc-b1", depth: 12, ex: { x: -170, y: -30, r: -8 } },
  { id: "arc-b2", depth: 18, ex: { x: -120, y: -20, r: -5 } },
  { id: "arc-b3", depth: 26, ex: { x: -70, y: -10, r: -2 } },
  { id: "gear", depth: 30, ex: { x: 150, y: 40, r: 30 } },
  { id: "circuits", depth: 40, ex: { x: 70, y: -120, r: 0 } },
  { id: "text", depth: 6, ex: { x: -40, y: 170, r: 0 } },
] as const;

const ETIQUETAS = [
  { x: 690, y: 520, titulo: "Engranaje", sub: "Mecánica y manufactura" },
  { x: 560, y: -90, titulo: "Circuitos", sub: "Electrónica y control" },
  { x: -170, y: -10, titulo: "Ondas", sub: "Investigación y divulgación" },
];

export default function HeroExplode() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = wrap.current!;
    const ctx = gsap.context(() => {
      const piezas = gsap.utils.toArray<SVGGElement>(".pieza-in");
      const titulo = gsap.utils.toArray<HTMLElement>(".h-letra");

      // Entrada (después de la intro)
      const entrada = gsap.timeline({ paused: true })
        .from(titulo, { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.025, ease: "power4.out" })
        .from(".h-fade", { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, "-=0.6")
        .from(piezas, { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 1, stagger: 0.06, ease: "back.out(1.6)" }, 0.1);

      let introVista = false;
      try { introVista = sessionStorage.getItem("sceime-intro") === "1"; } catch {}
      const play = () => entrada.play();
      if (introVista || reduce) play(); else window.addEventListener("sceime-intro-fin", play, { once: true });
      if (reduce) { entrada.progress(1); return; }

      // Vista explosionada con el scroll
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      PIEZAS.forEach((p) => tl.to(`#ex-${p.id}`, { x: p.ex.x, y: p.ex.y, rotation: p.ex.r, svgOrigin: "337 295", ease: "power2.inOut" }, 0));
      tl.to(".etiqueta", { opacity: 1, y: 0, stagger: 0.08, ease: "power2.out" }, 0.25)
        .to(".h-texto", { opacity: 0.15, y: -40, ease: "none" }, 0)
        .to(".h-guia", { strokeDashoffset: 0, ease: "none" }, 0.2);

      // Parallax del mouse
      const movers = PIEZAS.map((p) => ({
        x: gsap.quickTo(`#px-${p.id}`, "x", { duration: 0.8, ease: "power3" }),
        y: gsap.quickTo(`#px-${p.id}`, "y", { duration: 0.8, ease: "power3" }),
        d: p.depth,
      }));
      const onMove = (e: PointerEvent) => {
        const r = root.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / window.innerHeight - 0.5;
        movers.forEach((m) => { m.x(nx * m.d); m.y(ny * m.d); });
      };
      root.addEventListener("pointermove", onMove);
      return () => root.removeEventListener("pointermove", onMove);
    }, root);
    return () => { ctx.revert(); window.removeEventListener("sceime-intro-fin", () => {}); };
  }, []);

  const titulo = "Ingeniería que se construye";
  const p = LOGO_PARTS;
  return (
    <section ref={wrap} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <CircuitField />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noche to-transparent" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-4 md:grid-cols-[1fr_1.15fr]">
          <div className="h-texto relative z-10 order-2 md:order-1">
            <p className="h-fade font-display text-sm font-semibold tracking-[0.3em] text-celeste">{SITE.sigla} · UMSA · DESDE 2013</p>
            <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[0.98]" aria-label={titulo}>
              {titulo.split(" ").map((w, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                  {w.split("").map((l, j) => <span key={j} className="h-letra inline-block">{l}</span>)}
                </span>
              ))}
            </h1>
            <p className="h-fade mt-5 max-w-md text-lg text-gris">{SITE.descripcion}</p>
            <div className="h-fade mt-8 flex flex-wrap gap-3">
              <Link href="/trayectoria" className="magnet rounded-full bg-celeste px-6 py-3 font-semibold text-noche">Nuestra trayectoria</Link>
              <Link href="/unete" className="magnet rounded-full border border-borde bg-noche/60 px-6 py-3 backdrop-blur hover:border-celeste">Hazte socio</Link>
            </div>
            <p className="h-fade mt-10 hidden text-xs tracking-widest text-gris md:block">BAJA PARA DESARMAR EL LOGO ↓</p>
          </div>
          <div className="order-1 md:order-2">
            <svg viewBox={LOGO_VIEWBOX} className="mx-auto w-full max-w-[560px] overflow-visible" role="img" aria-label="Logo de la SCEIME en vista explosionada">
              {ETIQUETAS.map((e) => (
                <g key={e.titulo} className="etiqueta" style={{ opacity: 0, transform: "translateY(10px)" }}>
                  <text x={e.x} y={e.y} fill="#E8EEF6" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="26">{e.titulo}</text>
                  <text x={e.x} y={e.y + 26} fill="#9AA6B8" fontFamily="Inter, sans-serif" fontSize="16">{e.sub}</text>
                </g>
              ))}
              <circle className="h-guia" cx="337" cy="295" r="300" fill="none" stroke="#1E2A44" strokeWidth="1.5" strokeDasharray="1885" strokeDashoffset="1885" />
              {PIEZAS.map((pz) => {
                const d = p[pz.id];
                const fill = pz.id === "gear" || pz.id === "text" ? "#E8EEF6" : pz.id === "circuits" ? "#3291C4" : d.fill;
                return (
                  <g key={pz.id} id={`px-${pz.id}`}>
                    <g id={`ex-${pz.id}`}>
                      <g className="pieza-in"><path d={d.d} fill={fill} fillRule="evenodd" /></g>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
