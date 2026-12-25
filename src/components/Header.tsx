"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-borde bg-noche/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Inicio SCEIME">
          <Logo claro sinTexto className="h-9 w-auto" />
          <span className="font-display text-lg font-bold tracking-wide">SCEIME</span>
        </Link>
        <nav className="ml-auto hidden gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`rounded-md px-3 py-2 text-sm ${path === n.href ? "bg-panel text-tinta" : "text-gris hover:text-tinta"}`}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/unete" className="ml-auto rounded-md bg-celeste px-4 py-2 text-sm font-semibold text-noche hover:brightness-110 md:ml-2">Únete</Link>
        <button className="rounded-md border border-borde p-2 md:hidden" onClick={() => setAbierto(!abierto)} aria-label="Abrir menú" aria-expanded={abierto}>
          <span className="block h-0.5 w-5 bg-tinta" /><span className="mt-1 block h-0.5 w-5 bg-tinta" /><span className="mt-1 block h-0.5 w-5 bg-tinta" />
        </button>
      </div>
      {abierto && (
        <nav className="border-t border-borde px-4 py-2 md:hidden">
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setAbierto(false)} className="block py-3 text-tinta">{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
