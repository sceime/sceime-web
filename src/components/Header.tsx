"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import Logo from "./Logo";
import Tema from "./Tema";

/** Menú: claro sobre la portada celeste, oscuro sobre el resto. El logo gira con el scroll. */
export default function Header() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [claro, setClaro] = useState(path === "/");
  const logo = useRef<HTMLSpanElement>(null);
  const [temaClaro, setTemaClaro] = useState(false);
  useEffect(() => {
    const leer = () => setTemaClaro(document.documentElement.dataset.tema === "claro");
    leer(); const mo = new MutationObserver(leer); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const upd = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const hero = document.getElementById("hero");
        setClaro(!!hero && hero.getBoundingClientRect().bottom > 64);
        if (logo.current) logo.current.style.setProperty("--giro", `${scrollY * 0.3}deg`);
      });
    };
    upd(); addEventListener("scroll", upd, { passive: true });
    return () => removeEventListener("scroll", upd);
  }, [path]);

  const base = claro ? "bg-crema/90 text-carbon border-carbon/10" : "bg-noche/90 text-tinta border-borde";
  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-500 ${base}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-4">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Inicio SCEIME">
          <span ref={logo} className="block">
            <Logo id="logo-header" claro={!claro && !temaClaro} sinTexto className="h-9 w-auto" giro />
          </span>
          <span className="hidden font-display text-xl leading-none sm:inline">SCEIME</span>
        </Link>
        <nav className="ml-auto hidden gap-0.5 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`relative rounded-full px-3 py-2 text-sm transition-colors ${path === n.href ? (claro ? "bg-carbon/5" : "bg-white/10") : "opacity-75 hover:opacity-100"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto lg:ml-2"><Tema claro={claro || temaClaro} /></div>
        <Link href="/unete" className="magnet inline-flex items-center gap-2 rounded-full bg-celeste px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(50,145,196,.7)]">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />Únete
        </Link>
        <button className={`rounded-full border p-2.5 lg:hidden ${claro ? "border-carbon/20" : "border-white/20"}`} onClick={() => setAbierto(!abierto)} aria-label="Abrir menú" aria-expanded={abierto}>
          <span className="block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" />
        </button>
      </div>
      {abierto && (
        <nav className="border-t border-current/10 px-4 py-2 lg:hidden">
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setAbierto(false)} className="block py-3">{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
