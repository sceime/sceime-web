import Link from "next/link";
import { SITE, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-borde">
      <span className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,#3291C4,#8AA0F0,#E84848,#E8C178)" }} />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl">{SITE.sigla}<em className="text-coral">.</em></p>
          <p className="mt-2 text-sm text-gris">{SITE.nombre}<br />{SITE.universidad}<br />{SITE.sede}</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="text-gris hover:text-tinta">{n.label}</Link>)}
          <Link href="/verificar" className="text-gris hover:text-tinta">Verificar certificado</Link>
          <Link href="/panel" className="text-gris hover:text-tinta">Panel directiva (prueba)</Link>
          <Link href="/unete" className="text-gris hover:text-tinta">Únete</Link>
        </nav>
        <div className="text-sm">
          <p className="text-gris">Contacto</p>
          <p className="mt-1">{SITE.correo}</p>
          {SITE.redes.map((r) => <a key={r.url} href={r.url} className="mt-1 block text-coral hover:underline" target="_blank" rel="noopener noreferrer">{r.nombre} {r.usuario}</a>)}
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-gris">© {new Date().getFullYear()} {SITE.sigla} · UMSA</p>
    </footer>
  );
}
