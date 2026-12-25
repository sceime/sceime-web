import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Ejemplo from "@/components/Ejemplo";
import { COMUNICADOS } from "@/lib/site";
import { fecha } from "@/lib/format";

export const metadata: Metadata = { title: "Comunicados", description: "Noticias, convocatorias y avisos oficiales de la SCEIME." };

export default function Comunicados() {
  return (
    <>
      <PageHead titulo="Comunicados" texto="Noticias, convocatorias y avisos oficiales." />
      <div className="mx-auto max-w-3xl space-y-4 px-4">
        {COMUNICADOS.map((c) => (
          <article key={c.id} id={c.id} className="rounded-xl border border-borde bg-panel p-6">
            <p className="text-xs text-gris">{fecha(c.fecha)}</p>
            <h2 className="mt-1 text-xl font-semibold">{c.titulo}{c.ejemplo && <Ejemplo />}</h2>
            <p className="mt-2 text-gris">{c.texto}</p>
          </article>
        ))}
      </div>
    </>
  );
}
