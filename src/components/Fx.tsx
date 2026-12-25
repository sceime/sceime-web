"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Efectos globales: halo del cursor, botones magnéticos y títulos que entran con el scroll. */
export default function Fx() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fino = matchMedia("(pointer: fine)").matches;
    const limpiar: (() => void)[] = [];

    if (!reduce && fino) {
      const halo = document.createElement("div"); halo.className = "cursor-halo"; document.body.appendChild(halo);
      const hx = gsap.quickTo(halo, "x", { duration: 0.5, ease: "power3" }), hy = gsap.quickTo(halo, "y", { duration: 0.5, ease: "power3" });
      const mv = (e: PointerEvent) => { hx(e.clientX); hy(e.clientY); };
      window.addEventListener("pointermove", mv);
      limpiar.push(() => { window.removeEventListener("pointermove", mv); halo.remove(); });

      const imanes = () => document.querySelectorAll<HTMLElement>(".magnet").forEach((el) => {
        if (el.dataset.mag) return; el.dataset.mag = "1";
        const qx = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" }), qy = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
        el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.3); qy((e.clientY - r.top - r.height / 2) * 0.4); });
        el.addEventListener("pointerleave", () => { qx(0); qy(0); });
      });
      imanes(); const mo = new MutationObserver(imanes); mo.observe(document.body, { childList: true, subtree: true });
      limpiar.push(() => mo.disconnect());
    }

    if (!reduce) {
      const titulos = () => document.querySelectorAll<HTMLElement>(".titulo-scroll:not([data-ok])").forEach((el) => {
        el.dataset.ok = "1";
        gsap.from(el, { y: 60, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      titulos();
      document.querySelectorAll<HTMLElement>(".foto-revela").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(10% 20% 10% 20% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "center center", scrub: true } });
        const img = el.querySelector("img"); if (img) gsap.fromTo(img, { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
    } else {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => { el.style.opacity = "1"; el.style.transform = "none"; });
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    const alCargar = () => ScrollTrigger.refresh();
    addEventListener("load", alCargar, { once: true });
    return () => { clearTimeout(t); limpiar.forEach((f) => f()); };
  }, []);
  return null;
}
