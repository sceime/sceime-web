"use client";
import { useRef, type ReactNode } from "react";

/** Tarjeta que se inclina en 3D siguiendo el mouse, con un brillo que la recorre. */
export default function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  function move(e: React.PointerEvent) {
    const el = ref.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`); el.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    el.style.setProperty("--gx", `${x * 100}%`); el.style.setProperty("--gy", `${y * 100}%`);
  }
  function leave() { const el = ref.current; if (!el) return; el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
  return (
    <div style={{ perspective: "900px" }} className={className}>
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="tilt relative h-full overflow-hidden rounded-2xl">
        {children}
        <div className="tilt-brillo pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}
