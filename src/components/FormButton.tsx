/** Botón que abre el Google Form de pago o inscripción. Sin enlace, muestra "pronto". */
export default function FormButton({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href) return <span className="inline-block cursor-not-allowed rounded-full border border-borde px-5 py-2.5 text-sm text-gris">Inscripciones pronto</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block magnet inline-flex items-center gap-2 rounded-full bg-celeste px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(50,145,196,.8)]">{children} <span aria-hidden="true">↗</span></a>;
}
