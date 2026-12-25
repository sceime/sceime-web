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
    <div ref={ref} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-borde bg-borde md:grid-cols-5">
      {CIFRAS.map((c) => (
        <div key={c.t} className="cifra-box bg-noche px-5 py-8">
          <p className="font-display text-6xl font-bold text-celeste"><span className="cifra" data-n={c.n}>{c.n}</span></p>
          <p className="mt-2 text-sm text-gris">{c.t}</p>
        </div>
      ))}
    </div>
  );
}
