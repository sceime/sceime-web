"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CIFRAS } from "@/lib/site";

/** Cifras que cuentan desde 0 al entrar en pantalla. */
export default function Counters() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cifra").forEach((el) => {
        const fin = Number(el.dataset.n); const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, { v: fin, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
      });
      gsap.from(".cifra-box", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#1B3A8C,#14275E_55%,#0F1733)] px-6 py-12 text-white md:px-12">
      <div className="estrellas pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(138,160,240,.45),transparent_70%)]" />
      <div className="relative grid grid-cols-2 gap-y-10 md:grid-cols-5">
        {CIFRAS.map((c, i) => (
          <div key={c.t} className="cifra-box pr-4">
            <p className="font-display text-6xl leading-none md:text-7xl"><span className="cifra" data-n={c.n}>{c.n}</span></p>
            <span className="mt-4 block h-[2px] w-10" style={{ background: ["#E84848", "#E8C178", "#8AA0F0", "#5FD3B0", "#3291C4"][i % 5] }} />
            <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/70">{c.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
