"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";

// Arcos de adentro hacia afuera, como una onda que se expande.
const ARCS = ["arc-g3", "arc-b3", "arc-g2", "arc-b2", "arc-g1", "arc-b1"] as const;
const P = LOGO_PARTS;

/** Capa SVG independiente: cada pieza se mueve en su propia capa de GPU, sin repintar las demás. */
function Capa({ k, cls, giro = 0 }: { k: keyof typeof P; cls: string; giro?: number }) {
  const extra = giro ? { stroke: P[k].fill, strokeWidth: 9, strokeLinejoin: "round" as const, transform: `rotate(${giro} 342 414)` } : {};
  return (
    <svg viewBox={LOGO_VIEWBOX} className={`intro-capa ${cls}`} aria-hidden="true">
      <path d={P[k].d} fill={P[k].fill} fillRule="evenodd" {...extra} />
    </svg>
  );
}

/**
 * Intro: el engranaje completo entra girando, dos cortes de luz lo parten en cuartos, tres caen,
 * los circuitos brotan desde el eje, las ondas se expanden y el logo vuela a su lugar en el menú.
 * Se muestra una vez por sesión.
 */
export default function Intro() {
  const [activa, setActiva] = useState(false);
  const raiz = useRef<HTMLDivElement>(null), caja = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    let vista = false;
    try { vista = sessionStorage.getItem("sceime-intro") === "1"; } catch {}
    if (vista || matchMedia("(prefers-reduced-motion: reduce)").matches) { avisar(); return; }
    setActiva(true);
  }, []);

  function avisar() {
    try { sessionStorage.setItem("sceime-intro", "1"); } catch {}
    document.documentElement.style.overflow = "";
    window.dispatchEvent(new Event("sceime-intro-fin"));
  }

  useEffect(() => {
    if (!activa) return;
    document.documentElement.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const ejeG = "50.7% 70.2%", ejeA = "47.7% 70.2%";
      const fin = () => { avisar(); setActiva(false); };
      const t = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => volar() });
      tl.current = t;
      t.set(".ic, .ig, .igl", { transformOrigin: ejeG })
        .from(".ig, .igl", { scale: 0.25, rotation: -420, opacity: 0, duration: 1.15, ease: "expo.out" })
        .to(".ig, .igl", { rotation: 12, duration: 0.18, ease: "power2.in" }, "-=0.1")
        .to(".ig, .igl", { rotation: 0, duration: 0.5, ease: "elastic.out(1.2, 0.45)" })
        // Corte de luz
        .fromTo(".corte-v", { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 0.26, ease: "power4.in" }, "-=0.35")
        .fromTo(".corte-h", { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.26, ease: "power4.in" }, "<0.1")
        .to(".corte", { opacity: 0, duration: 0.35 })
        .to(".destello", { opacity: 0.9, duration: 0.08 }, "<")
        .to(".destello", { opacity: 0, duration: 0.5 })
        .to(".igl1", { x: 40, y: 220, rotation: 40, opacity: 0, duration: 0.85, ease: "power2.in" }, "<-0.45")
        .to(".igl2", { x: -120, y: 240, rotation: -30, opacity: 0, duration: 0.9, ease: "power2.in" }, "<0.05")
        .to(".igl3", { x: -200, y: 60, rotation: -60, opacity: 0, duration: 0.85, ease: "power2.in" }, "<0.05")
        .fromTo(".ig", { x: 10 }, { x: 0, duration: 0.6, ease: "elastic.out(1.4, 0.3)" }, "<")
        // Circuitos que brotan desde el eje
        .fromTo(".ic", { clipPath: "circle(0% at 50.7% 70.2%)", opacity: 1 }, { clipPath: "circle(75% at 50.7% 70.2%)", duration: 0.9, ease: "power2.inOut" }, "-=0.55")
        // Ondas
        .from(".ia", { scale: 0.4, opacity: 0, transformOrigin: ejeA, duration: 0.6, stagger: 0.07, ease: "back.out(2.2)" }, "-=0.55")
        .to(".ia", { scale: 1.04, transformOrigin: ejeA, duration: 0.16, stagger: 0.04, yoyo: true, repeat: 1, ease: "sine.inOut" }, "-=0.1")
        // Texto
        .fromTo(".it", { clipPath: "inset(0 0 100% 0)", y: 24 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.6 }, "-=0.45")
        .to({}, { duration: 0.35 })
        // Vuelo al logo del menú
        .to(".it", { opacity: 0, duration: 0.25 })
        .to(".it", { opacity: 0, duration: 0.25 });

      // Vuelo al logo del menú
      function volar() {
        const destino = document.getElementById("logo-header")?.getBoundingClientRect();
        const c = caja.current!.getBoundingClientRect();
        const v = gsap.timeline({ onComplete: fin });
        if (destino && destino.width > 0) {
          v.to(caja.current, { x: destino.left - c.left, y: destino.top - c.top, scale: destino.width / c.width, transformOrigin: "0 0", duration: 0.85, ease: "power3.inOut" });
        } else v.to(caja.current, { scale: 0.6, duration: 0.6 });
        v.to(raiz.current, { backgroundColor: "rgba(207,234,247,0)", duration: 0.7, ease: "power2.inOut" }, 0.1)
          .to(".boton-saltar", { opacity: 0, duration: 0.2 }, 0)
          .to(caja.current, { opacity: 0, duration: 0.2 }, ">-0.05");
        tl.current = v;
      }
    }, raiz);
    return () => { ctx.revert(); document.documentElement.style.overflow = ""; };
  }, [activa]);

  function saltar() { tl.current?.kill(); avisar(); setActiva(false); }

  if (!activa) return null;
  return (
    <div ref={raiz} className="intro grid place-items-center" aria-hidden="true">
      <div className="destello pointer-events-none absolute inset-0 bg-white opacity-0" />
      <div ref={caja} className="relative w-[min(78vw,520px)]" style={{ aspectRatio: "675 / 590" }}>
        {ARCS.map((k) => <Capa key={k} k={k} cls="ia" />)}
        <Capa k="gear" cls="igl igl1" giro={90} />
        <Capa k="gear" cls="igl igl2" giro={180} />
        <Capa k="gear" cls="igl igl3" giro={270} />
        <Capa k="gear" cls="ig" />
        <Capa k="circuits" cls="ic" />
        <Capa k="text" cls="it" />
        <span className="corte corte-v absolute w-[3px] origin-top rounded-full bg-white shadow-[0_0_24px_6px_rgba(255,255,255,.9)]" style={{ left: "50.5%", top: "18%", height: "104%" }} />
        <span className="corte corte-h absolute h-[3px] origin-right rounded-full bg-white shadow-[0_0_24px_6px_rgba(255,255,255,.9)]" style={{ top: "70%", left: "4%", width: "94%" }} />
      </div>
      <button onClick={saltar} className="boton-saltar absolute bottom-6 right-6 rounded-full bg-carbon/90 px-5 py-2.5 text-sm text-crema hover:bg-carbon">Saltar intro</button>
    </div>
  );
}
