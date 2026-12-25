"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";
import { EngranajeCompleto, EJE } from "./Logo";

const P = LOGO_PARTS;
const ARCS = ["arc-g3", "arc-b3", "arc-g2", "arc-b2", "arc-g1", "arc-b1"] as const;

type Nota = { x: number; y: number; k: string; t: string };
const PASOS: { color: string; kicker: string; titulo: [string, string, string]; nombre: string; texto: string; notas: Nota[] }[] = [
  {
    color: "#E8C178", kicker: "Mecánica · Manufactura", titulo: ["El", "engranaje", "que mueve todo"], nombre: "Engranaje",
    texto: "Diseño, máquinas y taller. Es la base: lo que se imagina en la SCEIME termina fabricado.",
    notas: [{ x: 70, y: 4, k: "Dientes", t: "Cada socio es un diente: si uno gira, gira todo el equipo." }, { x: 18, y: 76, k: "Eje", t: "El IIME, en Cota Cota: el punto donde todo se apoya." }],
  },
  {
    color: "#8AA0F0", kicker: "Electrónica · Control", titulo: ["Los", "circuitos", "que le dan vida"], nombre: "Circuitos",
    texto: "Sensores, microcontroladores y robots. Las pistas salen del engranaje: la mecánica que aprende a pensar.",
    notas: [{ x: 64, y: -6, k: "Pistas", t: "Llevan la idea del boceto hasta el control." }, { x: 2, y: 30, k: "Nodos", t: "Robótica, automatización y visión artificial." }],
  },
  {
    color: "#3291C4", kicker: "Investigación · Divulgación", titulo: ["Las", "ondas", "que llegan lejos"], nombre: "Ondas",
    texto: "Cada proyecto se expande: de un laboratorio a una feria, de una feria a un concurso internacional.",
    notas: [{ x: 0, y: -6, k: "Ondas azules", t: "Divulgación: llevamos la ingeniería al público." }, { x: 2, y: 78, k: "Ondas grises", t: "Investigación aplicada que llega a concursos." }],
  },
  {
    color: "#E84848", kicker: "MEC · ELM · MTR · ATZ", titulo: ["Una sola", "sociedad", "científica"], nombre: "Sociedad",
    texto: "Cuatro carreras, un mismo logo. Cada pieza sola funciona; juntas construyen.",
    notas: [{ x: 72, y: -8, k: "Desde 2013", t: "Estudiantes de la UMSA que investigan, fabrican y compiten." }],
  },
];

/** Recorrido fijado: el logo se desarma pieza por pieza al bajar, con notas, número gigante y pasos abajo. */
export default function PiezasLogo() {
  const sec = useRef<HTMLElement>(null), barra = useRef<HTMLDivElement>(null);
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: sec.current, start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        setPaso(Math.min(PASOS.length - 1, Math.floor(s.progress * PASOS.length * 0.999)));
        if (barra.current) barra.current.style.transform = `scaleX(${s.progress})`;
      },
    });
    return () => st.kill();
  }, []);

  // Animación de las piezas según el paso
  useEffect(() => {
    const q = gsap.utils.selector(sec);
    const foco = (sel: string, on: boolean, extra: gsap.TweenVars = {}) =>
      gsap.to(q(sel), { opacity: on ? 1 : 0.14, duration: 0.7, ease: "power3.out", overwrite: "auto", ...extra });
    const todo = paso === 3;
    foco(".l-gear", paso === 0 || todo, { x: paso === 0 ? 26 : 0, y: paso === 0 ? -14 : 0, scale: paso === 0 ? 1.06 : 1 });
    foco(".l-circ", paso === 1 || todo, { x: paso === 1 ? 30 : 0, y: paso === 1 ? -26 : 0, scale: paso === 1 ? 1.05 : 1 });
    foco(".l-arc", paso === 2 || todo, { x: paso === 2 ? -26 : 0, y: paso === 2 ? -6 : 0, stagger: 0.04 });
    gsap.to(q(".l-text"), { opacity: todo ? 1 : 0, y: todo ? 0 : 30, duration: 0.7, ease: "power3.out", overwrite: "auto" });
    gsap.fromTo(q(`.txt-${paso} .anima`), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", overwrite: "auto" });
    gsap.fromTo(q(".numero-gigante"), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", overwrite: "auto" });
    if (paso === 2) gsap.fromTo(q(".l-arc"), { scale: 1 }, { scale: 1.06, transformOrigin: "47.7% 70.2%", duration: 0.35, stagger: 0.07, yoyo: true, repeat: 1, ease: "sine.inOut", delay: 0.4 });
  }, [paso]);

  const p = PASOS[paso];
  return (
    <section ref={sec} className="relative h-[420vh] bg-noche">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="estrellas pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute inset-0 transition-[background] duration-700" style={{ background: `radial-gradient(60% 70% at 72% 45%, ${p.color}26, transparent 70%), radial-gradient(40% 50% at 8% 100%, #E8484818, transparent 70%)` }} />
        <span className="numero-gigante pointer-events-none absolute -bottom-[8vh] right-[2vw] select-none font-display text-[38vh] italic leading-none text-tinta/[0.05]" aria-hidden="true">{String(paso + 1).padStart(2, "0")}</span>

        <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-4 pt-20 md:grid-cols-[0.85fr_1.15fr] md:pt-0">
          {/* Texto del paso */}
          <div className="relative min-h-[220px] md:min-h-[340px]">
            {PASOS.map((s, i) => (
              <div key={s.nombre} className={`txt-${i} absolute inset-0 transition-opacity duration-300 ${i === paso ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={i !== paso}>
                <p className="anima kicker" style={{ color: s.color }}>{s.kicker}</p>
                <h2 className="anima mt-4 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02]">
                  {s.titulo[0]} <em className="acento" style={{ color: s.color }}>{s.titulo[1]}</em><br />{s.titulo[2]}
                </h2>
                <div className="anima mt-6 flex items-end gap-4">
                  <span className="font-display text-6xl italic leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mb-1 text-lg font-medium">{s.nombre}</span>
                </div>
                <span className="anima mt-2 block h-[2px] w-12" style={{ background: s.color }} />
                <p className="anima mt-5 max-w-sm text-gris">{s.texto}</p>
              </div>
            ))}
          </div>

          {/* Escenario del logo: cada pieza en su propia capa */}
          <div className="relative mx-auto w-full max-w-[560px]" style={{ aspectRatio: "675 / 590" }}>
            {ARCS.map((k) => (
              <svg key={k} viewBox={LOGO_VIEWBOX} className="capa l-arc" aria-hidden="true"><path d={P[k].d} fill={P[k].fill} fillRule="evenodd" /></svg>
            ))}
            <svg viewBox={LOGO_VIEWBOX} className="capa l-gear" aria-hidden="true">
              <defs><clipPath id="piezas-cuarto"><rect x={EJE.x - 1} y="0" width="400" height={EJE.y + 1} /></clipPath></defs>
              <g clipPath="url(#piezas-cuarto)">
                <g style={{ transformBox: "view-box", transformOrigin: `${EJE.x}px ${EJE.y}px`, animation: `giro ${paso === 0 ? 6 : 40}s linear infinite` }}>
                  <EngranajeCompleto fill="var(--color-tinta)" />
                </g>
              </g>
            </svg>
            <svg viewBox={LOGO_VIEWBOX} className="capa l-circ" aria-hidden="true">
              <path d={P.circuits.d} fill="#3291C4" fillRule="evenodd" />
            </svg>
            {/* Brillo que recorre los circuitos */}
            <svg viewBox={LOGO_VIEWBOX} className={`capa pointer-events-none transition-opacity duration-500 ${paso === 1 || paso === 3 ? "opacity-100" : "opacity-0"}`} aria-hidden="true"
              style={{ maskImage: "linear-gradient(110deg, transparent 40%, #000 50%, transparent 60%)", WebkitMaskImage: "linear-gradient(110deg, transparent 40%, #000 50%, transparent 60%)", maskSize: "250% 100%", WebkitMaskSize: "250% 100%", animation: "brillo 2.2s linear infinite" }}>
              <path d={P.circuits.d} fill="#CFEAF7" fillRule="evenodd" />
            </svg>
            <svg viewBox={LOGO_VIEWBOX} className="capa l-text opacity-0" aria-hidden="true"><path d={P.text.d} style={{ fill: "var(--color-tinta)" }} fillRule="evenodd" /></svg>

            {/* Notas */}
            {PASOS.map((s, i) => s.notas.map((n, j) => (
              <div key={n.k} className={`nota absolute z-10 hidden w-52 md:block rounded-xl border border-borde bg-panel/90 p-3 shadow-xl transition-[opacity,transform] md:w-60 ${i === paso ? "opacity-100 translate-y-0 scale-100 duration-500" : "pointer-events-none opacity-0 translate-y-3 scale-95 duration-200"}`}
                style={{ left: `${n.x}%`, top: `${n.y}%`, transitionDelay: i === paso ? `${250 + j * 120}ms` : "0ms", transitionTimingFunction: "cubic-bezier(.3,1.5,.5,1)" }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: s.color }}>{n.k}</p>
                <p className="mt-1 text-sm leading-snug">{n.t}</p>
              </div>
            )))}
          </div>
        </div>

        {/* Pasos */}
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-8">
          <div className="relative h-px bg-borde"><div ref={barra} className="absolute inset-0 origin-left scale-x-0" style={{ background: "linear-gradient(90deg,#E8C178,#8AA0F0,#3291C4,#E84848)" }} /></div>
          <ol className="mt-4 grid grid-cols-4 gap-2">
            {PASOS.map((s, i) => (
              <li key={s.nombre} className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors md:text-xs ${i === paso ? "" : "text-gris/60"}`}>
                <span style={{ color: i === paso ? s.color : undefined }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block">{s.nombre}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
