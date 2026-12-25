import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import FormButton from "@/components/FormButton";
import { FORM_SOCIO, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Únete", description: "Cómo hacerte socio de la SCEIME." };

const PASOS = [
  { t: "Llena el formulario", d: "Tus datos y tu R.U." },
  { t: "La directiva revisa", d: "Secretaría General aprueba tu solicitud." },
  { t: "Recibe tu carné QR", d: "Acceso al espacio, banco de horas y cursos." },
];

export default function Unete() {
  return (
    <>
      <PageHead titulo="Únete a la" acento="SCEIME" kicker="Hazte socio" color="#E84848" texto="Para estudiantes de Mecánica, Electromecánica, Mecatrónica y Automotriz de la UMSA." />
      <div className="mx-auto max-w-4xl px-4">
        <ol className="grid gap-3 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.t} className="rounded-xl border border-borde bg-panel p-5">
              <p className="font-display text-5xl italic text-coral">{i + 1}</p>
              <p className="mt-2 font-semibold">{p.t}</p>
              <p className="text-sm text-gris">{p.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8"><FormButton href={FORM_SOCIO}>Quiero ser socio</FormButton></div>
        <p className="mt-6 text-sm text-gris">Dudas: {SITE.correo}</p>
      </div>
    </>
  );
}
