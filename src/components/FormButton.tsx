/** Botón que abre el Google Form de pago o inscripción. Sin enlace, muestra "pronto". */
export default function FormButton({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href) return <span className="inline-block cursor-not-allowed rounded-md border border-borde px-4 py-2 text-sm text-gris">Inscripciones pronto</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-md bg-celeste px-4 py-2 text-sm font-semibold text-noche hover:brightness-110">{children}</a>;
}
