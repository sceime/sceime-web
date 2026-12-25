import Link from "next/link";
import Hero from "@/components/Hero";
import BandaEngranajes from "@/components/BandaEngranajes";
import PiezasLogo from "@/components/PiezasLogo";
import Counters from "@/components/Counters";
import PilaresGear from "@/components/PilaresGear";
import Tilt from "@/components/Tilt";
import Timeline from "@/components/Timeline";
import Marquee from "@/components/Marquee";
import CircuitField from "@/components/CircuitField";
import Galeria from "@/components/Galeria";
import Foto from "@/components/Foto";
import { SITE, DESTACADOS, INVESTIGACIONES, AUTORES_INFOMATRIX, SEMINARIOS, CARRERAS, CARRERA_MADRE } from "@/lib/site";

const COLOR_LOGRO = ["#E8C178", "#E84848", "#8AA0F0", "#5FD3B0"];

export default function Inicio() {
  return (
    <>
      <Hero />
      <BandaEngranajes />
      <PiezasLogo />

      {/* Quiénes somos + cifras */}
      <section className="relative mx-auto max-w-6xl px-4 py-28">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="kicker text-menta">Desde el {SITE.fundacion}</p>
            <h2 className="titulo-scroll mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">Una sociedad que <em className="acento text-menta">aprende haciendo</em>.</h2>
          </div>
          <p className="reveal text-lg text-gris">Con sede en el Instituto de Investigaciones Mecánicas y Electromecánicas (IIME), en el Campus de Cota Cota, reunimos a estudiantes que, con docentes asesores, impulsan la investigación, la formación práctica y la divulgación científica.</p>
        </div>
        <div className="foto-revela mt-14 overflow-hidden rounded-[28px]">
          <Foto f="grupo sceime" alt="Miembros de la SCEIME" className="h-[62vh] w-full object-cover object-center" />
        </div>
        <div className="mt-10"><Counters /></div>
      </section>

      {/* Logros */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-oro">Logros</p>
            <h2 className="titulo-scroll mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">Lo que nos <em className="acento text-oro">mueve</em>.</h2>
          </div>
          <Link href="/trayectoria" className="font-mono text-xs uppercase tracking-[0.2em] text-gris hover:text-tinta">Ver la trayectoria →</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {DESTACADOS.map((d, i) => (
            <Tilt key={d.titulo} className="reveal">
              <div className="relative h-full overflow-hidden border border-borde bg-panel p-8" style={{ ["--c" as string]: COLOR_LOGRO[i % 4] }}>
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--c)" }} />
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25" style={{ background: "radial-gradient(circle, var(--c), transparent 70%)" }} />
                <p className="font-display text-4xl italic leading-tight md:text-[2.6rem]" style={{ color: "var(--c)" }}>{d.sello}</p>
                <h3 className="mt-8 text-2xl">{d.titulo}</h3>
                <p className="mt-2 text-gris">{d.texto}</p>
                <span className="absolute bottom-5 right-6 font-display text-5xl italic text-borde">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20"><PilaresGear /></section>

      <Timeline />

      {/* Investigación */}
      <section className="relative overflow-hidden py-28">
        <CircuitField density={0.5} />
        <div className="relative mx-auto max-w-6xl px-4">
          <p className="kicker text-lavanda">Investigación aplicada · Infomatrix 2026</p>
          <h2 className="titulo-scroll mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">Ideas que se vuelven <em className="acento text-lavanda">prototipos</em>.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {INVESTIGACIONES.map((r, k) => (
              <Tilt key={r.titulo} className="reveal">
                <article className="h-full border border-borde bg-panel/90 p-7">
                  <p className="font-display text-6xl italic text-lavanda/40">{String(k + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-2xl leading-snug">{r.titulo}</h3>
                  <p className="mt-3 text-sm text-gris">{r.texto}</p>
                  <p className="mt-6 inline-block rounded-full border border-lavanda/60 px-3 py-1 font-mono text-xs text-lavanda">{r.dato}</p>
                </article>
              </Tilt>
            ))}
          </div>
          <p className="reveal mt-6 font-mono text-xs uppercase tracking-[0.15em] text-gris">Autores: {AUTORES_INFOMATRIX}</p>
        </div>
      </section>

      <Galeria />

      {/* MecaFest */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="kicker text-celeste">MecaFest 2026 · Ciencia &amp; Robótica</p>
            <h2 className="titulo-scroll mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">Cuatro <em className="acento text-celeste">seminarios</em> internacionales.</h2>
            <p className="reveal mt-5 max-w-sm text-gris">Expositores de Bolivia y Colombia, junto a Nova Forge y con respaldo de IEEE, con certificado de carga horaria.</p>
          </div>
          <ol className="divide-y divide-borde border-y border-borde">
            {SEMINARIOS.map((s, i) => (
              <li key={s.dia} className="reveal group grid grid-cols-[56px_1fr] gap-x-4 py-6">
                <span className="font-mono text-xs text-gris">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-celeste">{s.dia}</p>
                  <p className="mt-1 font-display text-xl leading-snug transition-transform duration-300 group-hover:translate-x-2">{s.titulo}</p>
                  <p className="mt-1 text-sm text-gris">{s.ponente}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Marquee />

      {/* La carrera a la que pertenecemos */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="relative overflow-hidden rounded-[28px] border border-borde bg-panel p-8 md:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(50,145,196,.25),transparent_70%)]" />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <p className="kicker text-celeste">Nuestra casa</p>
              <h2 className="titulo-scroll mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04]">Somos parte de <em className="acento text-celeste">{CARRERA_MADRE.nombre}</em>.</h2>
              <p className="reveal mt-5 max-w-lg text-gris">{CARRERA_MADRE.texto}</p>
              <div className="reveal mt-8 flex flex-wrap gap-8">
                {CARRERA_MADRE.cifras.map((c) => (
                  <div key={c.t}><p className="font-display text-5xl">{c.n}</p><p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gris">{c.t}</p></div>
                ))}
              </div>
              <a href={CARRERA_MADRE.web} target="_blank" rel="noopener noreferrer" className="magnet mt-9 inline-flex items-center gap-2 rounded-full bg-celeste px-6 py-3 font-semibold text-white">Visitar la página de la carrera <span aria-hidden="true">↗</span></a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {CARRERAS.map((c, i) => (
                <div key={c.sigla} className="reveal group rounded-2xl border border-borde bg-noche/40 p-5 transition-transform duration-500 hover:-translate-y-1.5" style={{ transitionDelay: `${i * 40}ms` }}>
                  <img src={`/carreras/${c.letra}.webp`} alt="" width={60} height={68} className="h-16 w-auto transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110" />
                  <p className="mt-4 font-mono text-[10px] tracking-[0.2em]" style={{ color: c.color }}>{c.sigla}</p>
                  <p className="mt-1 text-sm leading-snug">{c.nombre}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Únete */}
      <section className="relative overflow-hidden py-32 text-center">
        <div className="estrellas pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(50,145,196,.28),rgba(138,160,240,.12)_55%,transparent)]" />
        <div className="relative mx-auto max-w-3xl px-4">
          <p className="kicker text-celeste">Empezar</p>
          <h2 className="titulo-scroll mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[1.02]">Tu próximo proyecto <em className="acento text-celeste">empieza aquí</em>.</h2>
          <p className="reveal mx-auto mt-5 max-w-lg text-lg text-gris">Máquinas, competencias, cursos con certificado y un equipo que construye contigo.</p>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/unete" className="magnet inline-flex items-center gap-2 rounded-full bg-celeste px-8 py-4 font-semibold text-white shadow-[0_12px_36px_-12px_rgba(50,145,196,.9)]">Quiero unirme <span aria-hidden="true">↗</span></Link>
            <Link href="/cursos" className="magnet inline-flex items-center gap-2 rounded-full border border-borde px-8 py-4 font-semibold hover:border-tinta">Ver cursos</Link>
          </div>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.25em] text-gris">{SITE.sede}</p>
        </div>
      </section>
    </>
  );
}
