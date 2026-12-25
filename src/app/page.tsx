import Link from "next/link";
import Logo from "@/components/Logo";
import Gears from "@/components/Gears";
import Reveal from "@/components/Reveal";
import Ejemplo from "@/components/Ejemplo";
import { SITE, CARRERAS, LINEAS, CURSOS, PROYECTOS, COMUNICADOS } from "@/lib/site";
import { fecha } from "@/lib/format";

export default function Inicio() {
  return (
    <>
      {/* Portada: el logo armado */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-2 md:pt-20">
        <div>
          <p className="text-sm text-celeste">{SITE.universidad} · {SITE.carreras}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Sociedad Científica de Estudiantes</h1>
          <p className="mt-4 max-w-md text-lg text-gris">{SITE.descripcion}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/cursos" className="rounded-md bg-celeste px-5 py-3 font-semibold text-noche hover:brightness-110">Ver cursos</Link>
            <Link href="/unete" className="rounded-md border border-borde px-5 py-3 hover:bg-panel">Hazte socio</Link>
          </div>
        </div>
        <Logo claro className="mx-auto w-full max-w-md" />
      </section>

      {/* Carreras */}
      <section className="border-y border-borde bg-panel/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 md:grid-cols-4">
          {CARRERAS.map((c) => (
            <div key={c.sigla} className="py-8 text-center">
              <p className="font-display text-3xl font-bold text-celeste">{c.sigla}</p>
              <p className="mt-1 text-sm text-gris">{c.nombre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Qué hacemos + engranajes que giran con el scroll */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1fr_1.2fr]">
        <Gears className="mx-auto w-full max-w-sm" />
        <div>
          <h2 className="text-3xl font-bold">Qué hacemos</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {LINEAS.map((l) => (
              <Reveal key={l.titulo}>
                <h3 className="text-lg font-semibold">{l.titulo}</h3>
                <p className="mt-1 text-sm text-gris">{l.texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cursos destacados */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold">Cursos y talleres</h2>
          <Link href="/cursos" className="text-sm text-celeste hover:underline">Ver todos →</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CURSOS.slice(0, 3).map((c) => (
            <Reveal key={c.id} className="rounded-xl border border-borde bg-panel p-5">
              <p className="text-xs text-celeste">{c.modalidad}</p>
              <h3 className="mt-1 text-lg font-semibold">{c.titulo}{c.ejemplo && <Ejemplo />}</h3>
              <p className="mt-2 text-sm text-gris">{c.resumen}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Proyectos */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold">Proyectos y logros</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PROYECTOS.map((p) => (
            <Reveal key={p.titulo} className="rounded-xl border border-borde bg-gradient-to-br from-petroleo/40 to-panel p-6">
              <h3 className="text-2xl font-bold">{p.titulo}</h3>
              <p className="mt-2 text-gris">{p.texto}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Comunicados */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold">Comunicados</h2>
          <Link href="/comunicados" className="text-sm text-celeste hover:underline">Ver todos →</Link>
        </div>
        <ul className="mt-6 divide-y divide-borde border-y border-borde">
          {COMUNICADOS.slice(0, 3).map((c) => (
            <li key={c.id} className="py-4">
              <p className="text-xs text-gris">{fecha(c.fecha)}</p>
              <p className="mt-1 font-semibold">{c.titulo}{c.ejemplo && <Ejemplo />}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Únete */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-acero px-6 py-10 text-center md:px-12">
          <h2 className="text-3xl font-bold">Súmate a la sociedad</h2>
          <p className="mx-auto mt-2 max-w-lg text-cielo">Proyectos reales, máquinas, competencias y certificados por tus horas.</p>
          <Link href="/unete" className="mt-6 inline-block rounded-md bg-noche px-6 py-3 font-semibold hover:bg-panel">Cómo unirme</Link>
        </div>
      </section>
    </>
  );
}
