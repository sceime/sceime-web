"use client";
import { useEffect, useRef } from "react";

function gearPath(teeth: number, r: number, depth: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const ang = [a, a + step * 0.15, a + step * 0.5, a + step * 0.65];
    const rad = [r, r + depth, r + depth, r];
    ang.forEach((t, j) => pts.push(`${(Math.cos(t) * rad[j]).toFixed(1)},${(Math.sin(t) * rad[j]).toFixed(1)}`));
  }
  return `M${pts.join("L")}Z`;
}

/** Dos engranajes que engranan y giran según el scroll (relación de dientes real). */
export default function Gears({ className = "" }: { className?: string }) {
  const a = useRef<SVGGElement>(null), b = useRef<SVGGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const deg = window.scrollY * 0.25;
        a.current?.setAttribute("transform", `translate(130 130) rotate(${deg})`);
        b.current?.setAttribute("transform", `translate(291 201) rotate(${-deg * (18 / 12) + 15})`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <svg viewBox="0 0 420 330" className={className} aria-hidden="true">
      <g ref={a} transform="translate(130 130)">
        <path d={gearPath(18, 96, 16)} fill="#105F7D" />
        <circle r="34" fill="#0A0F1E" />
      </g>
      <g ref={b} transform="translate(291 201) rotate(15)">
        <path d={gearPath(12, 62, 16)} fill="#3291C4" />
        <circle r="22" fill="#0A0F1E" />
      </g>
    </svg>
  );
}
