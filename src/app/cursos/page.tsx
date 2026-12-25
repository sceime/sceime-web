import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Ejemplo from "@/components/Ejemplo";
import FormButton from "@/components/FormButton";
import { CURSOS } from "@/lib/site";
import { bs } from "@/lib/format";

export const metadata: Metadata = { title: "Cursos y talleres", description: "Cursos presenciales y virtuales de la SCEIME: CAD, manufactura CNC, electrónica y más." };

export default function Cursos() {
  return (
    <>
      <PageHead titulo="Cursos y" acento="talleres" kicker="Formación con certificado" color="#8AA0F0" texto="Inscríbete con el formulario de cada curso: subes tu comprobante QR y Finanzas confirma tu pago." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2 lg:grid-cols-3">
        {CURSOS.map((c) => (
          <article key={c.id} className="flex flex-col rounded-xl border border-borde bg-panel p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">{c.modalidad} · {c.fecha}</p>
            <h2 className="mt-1 text-xl font-semibold">{c.titulo}{c.ejemplo && <Ejemplo />}</h2>
            <p className="mt-2 flex-1 text-sm text-gris">{c.resumen}</p>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div><dt className="text-gris">Socio</dt><dd className="font-semibold">{bs(c.precioSocio)}</dd></div>
              <div><dt className="text-gris">No socio</dt><dd className="font-semibold">{bs(c.precioExterno)}</dd></div>
            </dl>
            <div className="mt-5"><FormButton href={c.form}>Inscribirme y pagar</FormButton></div>
          </article>
        ))}
      </div>
    </>
  );
}
