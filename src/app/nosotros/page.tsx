import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { SITE, DIRECTIVA, CARRERAS } from "@/lib/site";

export const metadata: Metadata = { title: "Nosotros", description: "Quiénes somos y directiva de la SCEIME." };

export default function Nosotros() {
  return (
    <>
      <PageHead titulo="Nosotros" texto={`${SITE.nombre}: estudiantes de ${CARRERAS.map((c) => c.nombre.replace("Ingeniería ", "")).join(", ")} de la ${SITE.universidad}, con sede en el ${SITE.sede}.`} />
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-bold">Directiva 2027</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTIVA.map((d) => (
            <div key={d.cargo} className="rounded-xl border border-borde bg-panel p-5">
              <p className="text-xs text-celeste">{d.cargo}</p>
              <p className="mt-1 font-semibold">{d.nombre || <span className="text-gris">Por designar</span>}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
