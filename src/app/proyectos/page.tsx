import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Gears from "@/components/Gears";
import { PROYECTOS } from "@/lib/site";

export const metadata: Metadata = { title: "Proyectos y logros", description: "Proyectos, competencias y logros de la SCEIME." };

export default function Proyectos() {
  return (
    <>
      <PageHead titulo="Proyectos y logros" />
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 md:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          {PROYECTOS.map((p) => (
            <article key={p.titulo} className="rounded-xl border border-borde bg-panel p-6">
              <h2 className="text-2xl font-bold">{p.titulo}</h2>
              <p className="mt-2 text-gris">{p.texto}</p>
            </article>
          ))}
        </div>
        <Gears className="hidden w-full md:block" />
      </div>
    </>
  );
}
