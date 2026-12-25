"use client";
import { useEffect, useRef } from "react";

/** Barra multicolor arriba de la página que avanza con la lectura. */
export default function Progreso() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    upd(); addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd);
    return () => { removeEventListener("scroll", upd); removeEventListener("resize", upd); };
  }, []);
  return <div ref={ref} className="progreso" aria-hidden="true" />;
}
