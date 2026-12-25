"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CARRERAS, SITE } from "@/lib/site";
import Mascota from "./Mascota";

const HERRAMIENTA = { engranaje: "llave", rayo: "rayo", chip: "chip", rueda: "rueda" } as const;

// Posición de cada tarjeta en el abanico: x, y en %, giro y profundidad para el parallax.
const ABANICO = [
  { x: 0, y: 2, r: -6, z: 2, d: 18 },
  { x: 52, y: -2, r: 5, z: 1, d: 10 },
  { x: 54, y: 51, r: -4, z: 4, d: 26 },
  { x: 3, y: 54, r: 4, z: 3, d: 14 },
];

/** Portada crema: título con palabra en cursiva y un abanico de tarjetas, una por carrera, que flotan y siguen al mouse. */
export default function Hero() {
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const cartas = gsap.utils.toArray<HTMLElement>(".carta");
      const entrada = gsap.timeline({ paused: true })
        .from(".h-linea > span", { yPercent: 115, duration: 1.05, stagger: 0.09, ease: "power4.out" })
        .from(".h-subraya", { scaleX: 0, transformOrigin: "0 50%", duration: 0.8, ease: "power3.inOut" }, "-=0.5")
        .from(".h-fade", { y: 22, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.7")
        .from(cartas, { y: 260, x: () => gsap.utils.random(-120, 120), rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0.15);
      let vista = false;
      try { vista = sessionStorage.getItem("sceime-intro") === "1"; } catch {}
      if (reduce) { entrada.progress(1); return; }
      if (vista) entrada.play(); else addEventListener("sceime-intro-fin", () => entrada.play(), { once: true });

      // Flotan suave, cada una a su ritmo
      cartas.forEach((c, i) => gsap.to(c.querySelector(".carta-flota"), { y: -12, rotation: i % 2 ? 1.2 : -1.2, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" }));

      // Parallax del mouse por profundidad
      const movs = cartas.map((c, i) => ({ x: gsap.quickTo(c, "x", { duration: 0.9, ease: "power3" }), y: gsap.quickTo(c, "y", { duration: 0.9, ease: "power3" }), d: ABANICO[i].d }));
      const blobs = gsap.utils.toArray<HTMLElement>(".h-blob").map((b, i) => ({ x: gsap.quickTo(b, "x", { duration: 2 }), y: gsap.quickTo(b, "y", { duration: 2 }), d: (i + 1) * 30 }));
      const mover = (e: PointerEvent) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        movs.forEach((m) => { m.x(nx * m.d * 2); m.y(ny * m.d * 2); });
        blobs.forEach((b) => { b.x(nx * b.d); b.y(ny * b.d); });
      };
      addEventListener("pointermove", mover);

      // Al bajar, el abanico se abre y se aleja
      const st = gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      cartas.forEach((c, i) => st.to(c.querySelector(".carta-abre"), { xPercent: (i - 1.5) * 40, yPercent: -40 - i * 18, rotation: ABANICO[i].r * 3, ease: "none" }, 0));
      st.to(".h-texto", { yPercent: -18, opacity: 0.2, ease: "none" }, 0);
      return () => removeEventListener("pointermove", mover);
    }, raiz);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={raiz} className="relative overflow-hidden bg-crema text-carbon">
      {/* Manchas de color de fondo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="h-blob absolute -left-[10%] top-[10%] h-[55vh] w-[55vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(232,72,72,.28),transparent_65%)]" /></div>
        <div className="h-blob absolute right-[-5%] top-[-10%] h-[70vh] w-[70vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(138,160,240,.38),transparent_65%)]" style={{ animationDelay: "-6s" }} /></div>
        <div className="h-blob absolute bottom-[-20%] left-[35%] h-[60vh] w-[60vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(232,193,120,.35),transparent_65%)]" style={{ animationDelay: "-12s" }} /></div>
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_1fr]">
        <div className="h-texto relative z-10">
          <p className="h-fade kicker text-coral">{SITE.sigla} · UMSA · desde 2013</p>
          <h1 className="mt-6 text-[clamp(3rem,7.4vw,6.2rem)] leading-[0.95]">
            <span className="h-linea block overflow-hidden pb-[0.08em]"><span className="block">Ingeniería</span></span>
            <span className="h-linea block overflow-hidden pb-[0.12em]"><span className="block">que <em className="relative italic text-coral">se construye<span className="h-subraya absolute -bottom-[0.04em] left-0 h-[3px] w-full bg-coral" /></em></span></span>
            <span className="h-linea block overflow-hidden pb-[0.08em]"><span className="block">en equipo.</span></span>
          </h1>
          <p className="h-fade mt-7 max-w-md text-lg text-carbon/70">{SITE.descripcion}</p>
          <div className="h-fade mt-9 flex flex-wrap gap-3">
            <Link href="/unete" className="magnet inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(232,72,72,.8)]">Hazte socio <span aria-hidden="true">↗</span></Link>
            <Link href="/trayectoria" className="magnet inline-flex items-center gap-2 rounded-full border border-carbon/20 px-7 py-3.5 font-semibold hover:bg-carbon hover:text-crema">Nuestra trayectoria</Link>
          </div>
          <div className="h-fade mt-12 flex gap-6 font-mono text-xs tracking-widest text-carbon/50">
            {CARRERAS.map((c) => <span key={c.sigla} style={{ color: c.color }} className="font-semibold">{c.sigla}</span>)}
          </div>
        </div>

        <div className="relative mx-auto aspect-[1/1.2] w-full max-w-[540px]" style={{ perspective: "1200px" }}>
          {CARRERAS.map((c, i) => {
            const a = ABANICO[i];
            return (
              <div key={c.sigla} className="carta absolute w-[45%]" style={{ left: `${a.x}%`, top: `${a.y}%`, zIndex: a.z }}>
                <div className="carta-abre">
                  <div className="carta-flota">
                    <Link href="/nosotros" style={{ background: c.fondo, rotate: `${a.r}deg` }}
                      className="group relative block aspect-[3/4] overflow-hidden rounded-[22px] p-5 text-white shadow-[0_30px_60px_-20px_rgba(24,24,27,.55)] transition-[rotate,translate,scale] duration-500 hover:z-10 hover:!rotate-0 hover:-translate-y-3 hover:scale-[1.04]">
                      <div className="flex items-start justify-between font-mono text-[10px] tracking-[0.25em] text-white/70"><span>{c.modo.toUpperCase()}</span><span aria-hidden="true">↗</span></div>
                      <p className="mt-5 font-display text-[clamp(1.05rem,2vw,1.45rem)] leading-[1.12]">
                        {c.frase[0]} <em className="italic underline decoration-2 underline-offset-4" style={{ color: c.color }}>{c.frase[1]}</em> {c.frase[2]}
                      </p>
                      <Mascota herramienta={HERRAMIENTA[c.icono]} color={c.color} idx={i} className="absolute -bottom-1 right-1 h-[58%] w-auto transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105" />
                      <div className="absolute bottom-5 left-6">
                        <span className="font-mono text-[10px] tracking-[0.25em] text-white/80">{c.sigla}</span>
                        <span className="mt-1.5 block h-[2px] w-8" style={{ background: c.color }} />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
