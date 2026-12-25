"use client";
import { useEffect, useRef } from "react";

type Trace = { pts: [number, number][]; len: number; segs: number[] };
type Pulse = { t: Trace; d: number; v: number; hue: number };

/** Fondo de pistas de circuito impreso con pulsos de luz que viajan. Reacciona al mouse. */
export default function CircuitField({ className = "", density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let base: HTMLCanvasElement | null = null;
    let W = 0, H = 0, dpr = 1, traces: Trace[] = [], pulses: Pulse[] = [], raf = 0, visible = true;
    const mouse = { x: -999, y: -999 };
    const G = 26;
    const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

    function build() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = [];
      const n = Math.round((W * H) / 16000 * density);
      for (let i = 0; i < n; i++) {
        let x = Math.round((Math.random() * W) / G) * G, y = Math.round((Math.random() * H) / G) * G;
        let d = Math.floor(Math.random() * 4) * 2;
        const pts: [number, number][] = [[x, y]];
        const steps = 3 + Math.floor(Math.random() * 5);
        for (let s = 0; s < steps; s++) {
          const L = (1 + Math.floor(Math.random() * 4)) * G;
          x += dirs[d][0] * L; y += dirs[d][1] * L; pts.push([x, y]);
          d = (d + (Math.random() < 0.5 ? 1 : 7)) % 8;
        }
        const segs: number[] = []; let len = 0;
        for (let k = 1; k < pts.length; k++) { const s = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); segs.push(s); len += s; }
        traces.push({ pts, len, segs });
      }
      pintarBase();
    }
    function at(t: Trace, d: number): [number, number] {
      for (let k = 0; k < t.segs.length; k++) {
        if (d <= t.segs[k]) { const a = t.pts[k], b = t.pts[k + 1], f = d / t.segs[k]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
        d -= t.segs[k];
      }
      return t.pts[t.pts.length - 1];
    }
    function pintarBase() {
      base = document.createElement("canvas"); base.width = W * dpr; base.height = H * dpr;
      const b = base.getContext("2d")!; b.setTransform(dpr, 0, 0, dpr, 0, 0);
      dibujar(b);
    }
    function drawBase() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      if (base) ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function dibujar(c: CanvasRenderingContext2D) {
      const hexc = (x: number, y: number, r: number) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; if (i) c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); else c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } c.closePath(); c.stroke(); };
      c.lineWidth = 1.2; c.strokeStyle = "rgba(138,160,240,0.16)";
      for (const t of traces) {
        c.beginPath(); t.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
        const e = t.pts[t.pts.length - 1]; hexc(e[0], e[1], 4);
      }
    }
    function frame() {
      if (!visible) { raf = 0; return; }
      drawBase();
      if (pulses.length < traces.length * 0.35 && Math.random() < 0.35) {
        let t = traces[Math.floor(Math.random() * traces.length)];
        if (mouse.x > -500 && Math.random() < 0.6) {
          let best = Infinity;
          for (const c of traces) { const p = c.pts[0]; const dd = (p[0] - mouse.x) ** 2 + (p[1] - mouse.y) ** 2; if (dd < best) { best = dd; t = c; } }
        }
        pulses.push({ t, d: 0, v: 1.6 + Math.random() * 2.4, hue: Math.random() });
      }
      for (const p of pulses) {
        p.d += p.v;
        const [x, y] = at(p.t, p.d), [x2, y2] = at(p.t, Math.max(0, p.d - 34));
        const g = ctx.createLinearGradient(x2, y2, x, y);
        const c = p.hue > 0.75 ? "232,193,120" : p.hue > 0.5 ? "232,72,72" : "138,160,240";
        g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(1, `rgba(${c},0.95)`);
        ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = `rgba(${c},1)`; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
      }
      pulses = pulses.filter((p) => p.d < p.t.len);
      if (mouse.x > -500) {
        const rg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
        rg.addColorStop(0, "rgba(50,145,198,0.10)"); rg.addColorStop(1, "rgba(50,145,198,0)");
        ctx.fillStyle = rg; ctx.fillRect(mouse.x - 180, mouse.y - 180, 360, 360);
      }
      raf = requestAnimationFrame(frame);
    }
    build();
    if (reduce) { drawBase(); }
    else raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => { build(); if (reduce) drawBase(); }); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduce) raf = requestAnimationFrame(frame); }); io.observe(cv);
    const mm = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const ml = () => { mouse.x = -999; };
    window.addEventListener("pointermove", mm); cv.parentElement?.addEventListener("pointerleave", ml);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", mm); };
  }, [density]);
  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
