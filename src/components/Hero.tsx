"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CARRERAS, SITE } from "@/lib/site";
import Mascota from "./Mascota";
import { gearPath } from "@/lib/gear";

/** Portada celeste (temática 2027): título con palabra en cursiva y la mascota de la SCEIME, que mira al mouse, salta al tocarla y tiene a las cuatro carreras girando a su alrededor. */
export default function Hero() {
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const entrada = gsap.timeline({ paused: true })
        .from(".h-linea > span", { yPercent: 115, duration: 1.05, stagger: 0.09, ease: "power4.out" })
        .from(".h-fade", { y: 22, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.7")
        .from(".h-masc", { y: 220, scale: 0.6, opacity: 0, duration: 1.2, ease: "back.out(1.5)" }, 0.2)
        .from(".h-insignia", { scale: 0, opacity: 0, duration: 0.7, stagger: 0.1, ease: "back.out(2)" }, 0.7)
        .from(".h-aro", { scale: 0.4, opacity: 0, rotation: -90, duration: 1.4, ease: "expo.out" }, 0.3);
      let vista = false;
      try { vista = sessionStorage.getItem("sceime-intro") === "1"; } catch {}
      if (reduce) { entrada.progress(1); return; }
      if (vista) entrada.play(); else addEventListener("sceime-intro-fin", () => entrada.play(), { once: true });

      // La mascota mira al mouse y se inclina hacia él
      const m = raiz.current!.querySelector<HTMLElement>(".h-masc")!;
      const rot = gsap.quickTo(m, "rotation", { duration: 0.8, ease: "power3" });
      const mx = gsap.quickTo(m, "x", { duration: 1, ease: "power3" });
      const blobs = gsap.utils.toArray<HTMLElement>(".h-blob").map((b, i) => ({ x: gsap.quickTo(b, "x", { duration: 2 }), y: gsap.quickTo(b, "y", { duration: 2 }), d: (i + 1) * 30 }));
      const mover = (e: PointerEvent) => {
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height * 0.3)) / innerHeight;
        m.style.setProperty("--mx", String(Math.max(-1, Math.min(1, dx * 2.2))));
        m.style.setProperty("--my", String(Math.max(-1, Math.min(1, dy * 2.2))));
        rot(dx * 10); mx(dx * 40);
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        blobs.forEach((b) => { b.x(nx * b.d); b.y(ny * b.d); });
      };
      addEventListener("pointermove", mover);

      // Al tocarla da un salto con giro
      const saltar = () => gsap.timeline()
        .to(m, { y: -90, scaleY: 1.06, duration: 0.35, ease: "power2.out" })
        .to(m.querySelector("svg"), { rotation: 360, transformOrigin: "50% 60%", duration: 0.6, ease: "power2.inOut" }, 0)
        .to(m, { y: 0, scaleY: 1, duration: 0.5, ease: "bounce.out" })
        .set(m.querySelector("svg"), { rotation: 0 });
      m.addEventListener("click", saltar);

      // Al bajar, la mascota se despide rodando y el aro se abre
      const st = gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      st.to(".h-escena", { yPercent: 30, scale: 0.85, ease: "none" }, 0)
        .to(".h-aro", { scale: 1.5, opacity: 0, ease: "none" }, 0)
        .to(".h-texto", { yPercent: -18, opacity: 0.2, ease: "none" }, 0);
      return () => { removeEventListener("pointermove", mover); m.removeEventListener("click", saltar); };
    }, raiz);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={raiz} className="relative overflow-hidden bg-[radial-gradient(90%_90%_at_55%_45%,#F6FBFE,#DDF0FB_55%,#A9D8F2)] text-carbon">
      {/* Manchas de color de fondo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="h-blob absolute -left-[10%] top-[10%] h-[55vh] w-[55vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.9),transparent_65%)]" /></div>
        <div className="h-blob absolute right-[-5%] top-[-10%] h-[70vh] w-[70vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(122,196,236,.55),transparent_65%)]" style={{ animationDelay: "-6s" }} /></div>
        <div className="h-blob absolute bottom-[-20%] left-[35%] h-[60vh] w-[60vh]"><div className="blob h-full w-full rounded-full bg-[radial-gradient(circle,rgba(50,145,196,.30),transparent_65%)]" style={{ animationDelay: "-12s" }} /></div>
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_1fr]">
        <div className="h-texto relative z-10">
          <p className="h-fade kicker text-celeste">{SITE.sigla} · UMSA · desde 2013</p>
          <h1 className="mt-6 text-[clamp(3rem,7.4vw,6.2rem)] leading-[0.95]">
            <span className="h-linea block overflow-hidden pb-[0.08em]"><span className="block">Ingeniería</span></span>
            <span className="h-linea block overflow-hidden pb-[0.12em]"><span className="block">que <em className="relative italic text-acero">se construye<span className="h-subraya absolute -bottom-[0.04em] left-0 h-[3px] w-full bg-celeste" /></em></span></span>
            <span className="h-linea block overflow-hidden pb-[0.08em]"><span className="block">en equipo.</span></span>
          </h1>
          <p className="h-fade mt-7 max-w-md text-lg text-carbon/70">{SITE.descripcion}</p>
          <div className="h-fade mt-9 flex flex-wrap gap-3">
            <Link href="/unete" className="magnet inline-flex items-center gap-2 rounded-full bg-celeste px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(50,145,196,.8)]">Hazte socio <span aria-hidden="true">↗</span></Link>
            <Link href="/trayectoria" className="magnet inline-flex items-center gap-2 rounded-full border border-carbon/20 px-7 py-3.5 font-semibold hover:bg-carbon hover:text-crema">Nuestra trayectoria</Link>
          </div>
          <div className="h-fade mt-12 flex gap-6 font-mono text-xs tracking-widest text-carbon/50">
            {CARRERAS.map((c) => <span key={c.sigla} style={{ color: c.color }} className="font-semibold">{c.sigla}</span>)}
          </div>
        </div>

        <div className="h-escena relative mx-auto aspect-square w-full max-w-[540px]">
          {/* Engranaje grande que gira detrás */}
          <svg viewBox="-260 -260 520 520" className="h-aro pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <g className="[animation:giro_40s_linear_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <path d={gearPath(24, 205, 26)} fill="none" stroke="#18181B" strokeOpacity=".12" strokeWidth="2" strokeLinejoin="round" />
              <circle r="150" fill="none" stroke="#3291C4" strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="4 10" />
            </g>
            <circle r="120" fill="url(#h-luz)" />
            <defs><radialGradient id="h-luz"><stop offset="0" stopColor="#8AA0F0" stopOpacity=".45" /><stop offset="1" stopColor="#8AA0F0" stopOpacity="0" /></radialGradient></defs>
          </svg>

          {/* Las cuatro carreras en órbita */}
          <div className="absolute inset-[4%] [animation:giro_36s_linear_infinite]">
            {CARRERAS.map((c, i) => {
              const a = (i * 90 - 45) * (Math.PI / 180);
              return (
                <div key={c.sigla} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%` }}>
                  <div className="[animation:giro_36s_linear_infinite_reverse]"><div className="h-insignia">
                    <Link href="/nosotros" className="group relative flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full border-2 bg-white shadow-[0_12px_30px_-12px_rgba(24,24,27,.4)] transition-transform duration-300 hover:scale-125"
                      style={{ borderColor: c.color }} aria-label={c.nombre}>
                      <img src={`/carreras/${c.letra}.webp`} alt="" width={44} height={50} className="h-11 w-auto" />
                      <span className="mt-0.5 font-mono text-[9px] font-semibold tracking-[0.15em] text-carbon">{c.sigla}</span>
                      <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-full bg-carbon px-3 py-1 text-xs text-crema opacity-0 transition-opacity group-hover:opacity-100">{c.nombre}</span>
                    </Link>
                  </div></div>
                </div>
              );
            })}
          </div>

          {/* Mascota */}
          <button className="h-masc absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-[54%] cursor-pointer" aria-label="Mascota de la SCEIME: tócala para que salte">
            <Mascota herramienta="ninguna" color="#E84848" className="h-auto w-full" />
          </button>
          <p className="h-fade absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.25em] text-carbon/50">Tócame · 4 carreras, 1 equipo</p>
        </div>
      </div>
    </section>
  );
}
