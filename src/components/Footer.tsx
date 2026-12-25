import Link from "next/link";
import { SITE, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-borde">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{SITE.sigla}</p>
          <p className="mt-2 text-sm text-gris">{SITE.nombre}<br />{SITE.universidad}<br />{SITE.sede}</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="text-gris hover:text-tinta">{n.label}</Link>)}
          <Link href="/verificar" className="text-gris hover:text-tinta">Verificar certificado</Link>
          <Link href="/unete" className="text-gris hover:text-tinta">Únete</Link>
        </nav>
        <div className="text-sm">
          <p className="text-gris">Contacto</p>
          <p className="mt-1">{SITE.correo}</p>
          {SITE.redes.map((r) => <a key={r.url} href={r.url} className="mt-1 block text-celeste hover:underline" target="_blank" rel="noopener noreferrer">{r.nombre} {r.usuario}</a>)}
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-gris">© {new Date().getFullYear()} {SITE.sigla} · UMSA</p>
    </footer>
  );
}
