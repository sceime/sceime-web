import Link from "next/link";
import HeroExplode from "@/components/HeroExplode";
import Counters from "@/components/Counters";
import PilaresGear from "@/components/PilaresGear";
import Tilt from "@/components/Tilt";
import Timeline from "@/components/Timeline";
import RocketScroll from "@/components/RocketScroll";
import Marquee from "@/components/Marquee";
import CircuitField from "@/components/CircuitField";
import Galeria from "@/components/Galeria";
import { SITE, CARRERAS, DESTACADOS, INVESTIGACIONES, AUTORES_INFOMATRIX, SEMINARIOS, foto } from "@/lib/site";

const TONO: Record<string, string> = { celeste: "from-celeste/30", acero: "from-acero/40", petroleo: "from-petroleo/60" };

export default function Inicio() {
  return (
    <>
      <HeroExplode />

      {/* Carreras */}
      <section className="border-y border-borde bg-panel/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {CARRERAS.map((c) => (
            <div key={c.sigla} className="group border-borde px-4 py-8 text-center md:border-r md:last:border-r-0">
              <p className="font-display text-4xl font-bold text-celeste transition-transform duration-500 group-hover:-translate-y-1">{c.sigla}</p>
              <p className="mt-1 text-sm text-gris">{c.nombre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiénes somos + cifras */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <h2 className="titulo-scroll text-4xl font-bold leading-tight md:text-5xl">Fundada el {SITE.fundacion}</h2>
          <p className="reveal text-lg text-gris">La SCEIME tiene su sede en el Instituto de Investigaciones Mecánicas y Electromecánicas (IIME), en el Campus de Cota Cota. Reúne a estudiantes que, con el acompañamiento de docentes asesores, impulsan la investigación, la formación práctica y la divulgación científica.</p>
        </div>
        <div className="foto-revela mt-12 overflow-hidden rounded-3xl">
          <img src={foto("grupo sceime")} alt="Miembros de la SCEIME" className="h-[60vh] w-full object-cover object-center" />
        </div>
        <div className="mt-14"><Counters /></div>
      </section>

      {/* Pilares */}
      <section className="mx-auto max-w-6xl px-4 py-16"><PilaresGear /></section>

      {/* Logros destacados */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="titulo-scroll text-4xl font-bold md:text-5xl">Logros que nos mueven</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {DESTACADOS.map((d) => (
            <Tilt key={d.titulo} className="reveal">
              <div className={`h-full border border-borde bg-gradient-to-br ${TONO[d.tono]} to-panel p-8`}>
                <p className="font-display text-3xl font-bold tracking-wide text-cielo md:text-4xl">{d.sello}</p>
                <h3 className="mt-6 text-2xl font-bold">{d.titulo}</h3>
                <p className="mt-2 text-gris">{d.texto}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <Timeline />

      {/* Investigación */}
      <section className="relative overflow-hidden py-24">
        <CircuitField density={0.5} />
        <div className="relative mx-auto max-w-6xl px-4">
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">INVESTIGACIÓN APLICADA · INFOMATRIX 2026</p>
          <h2 className="titulo-scroll mt-2 text-4xl font-bold md:text-5xl">Ideas que se vuelven prototipos</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {INVESTIGACIONES.map((r, k) => (
              <Tilt key={r.titulo} className="reveal">
                <article className="h-full border border-borde bg-noche/85 p-7 backdrop-blur">
                  <p className="font-display text-5xl font-bold text-borde">{String(k + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug">{r.titulo}</h3>
                  <p className="mt-3 text-sm text-gris">{r.texto}</p>
                  <p className="mt-5 inline-block rounded-md border border-celeste/60 px-3 py-1 font-display text-sm font-semibold text-celeste">{r.dato}</p>
                </article>
              </Tilt>
            ))}
          </div>
          <p className="reveal mt-6 text-sm text-gris">Autores: {AUTORES_INFOMATRIX}.</p>
        </div>
      </section>

      <Galeria />

      <RocketScroll />

      {/* MecaFest */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-celeste">MECAFEST 2026 · CIENCIA &amp; ROBÓTICA</p>
        <h2 className="titulo-scroll mt-2 text-4xl font-bold md:text-5xl">Seminarios internacionales</h2>
        <ol className="mt-10 divide-y divide-borde border-y border-borde">
          {SEMINARIOS.map((s) => (
            <li key={s.dia} className="reveal group grid gap-2 py-6 transition-colors hover:bg-panel/50 md:grid-cols-[120px_1fr_auto] md:items-center md:px-4">
              <span className="font-display text-2xl font-bold text-celeste">{s.dia}</span>
              <span className="text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2">{s.titulo}</span>
              <span className="text-sm text-gris">{s.ponente}</span>
            </li>
          ))}
        </ol>
      </section>

      <Marquee />

      {/* Únete */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-acero px-6 py-16 text-center md:px-12">
          <CircuitField density={0.7} />
          <h2 className="titulo-scroll relative text-4xl font-bold md:text-5xl">Tu próximo proyecto empieza aquí</h2>
          <p className="relative mx-auto mt-3 max-w-lg text-cielo">Máquinas, competencias, cursos con certificado y un equipo que construye.</p>
          <Link href="/unete" className="magnet relative mt-8 inline-block rounded-full bg-noche px-8 py-4 font-semibold hover:bg-panel">Quiero unirme</Link>
        </div>
      </section>
    </>
  );
}
