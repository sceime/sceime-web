"use client";
import { useEffect, useState } from "react";
import {
  CARGOS, MODULOS, PERMISOS, cargar, guardar, datosIniciales, id,
  type Cargo, type Datos, type Modulo, type Miembro, type Curso,
} from "@/lib/simulador";

const fmtHora = (t?: number) => (t ? new Date(t).toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" }) : "—");
const fmtFecha = (s: string) => new Date(s + "T12:00:00").toLocaleDateString("es-BO", { day: "numeric", month: "short", year: "numeric" });
const bs = (n: number) => (n === 0 ? "Gratis" : `Bs ${n}`);
const COLOR_CARRERA = { MEC: "#2B8FD0", ELM: "#F2A91E", MTR: "#D2452B", ATZ: "#6CB33F", "—": "#757575" } as const;

/** Panel interno con la directiva oficial 2027. Hasta conectar Supabase, los registros viven solo en este navegador. */
export default function Simulador() {
  const [d, setD] = useState<Datos | null>(null);
  const [yo, setYo] = useState<Miembro | null>(null);
  const [mod, setMod] = useState<Modulo>("resumen");
  const [aviso, setAviso] = useState("");

  useEffect(() => { setD(cargar()); }, []);
  useEffect(() => { if (d) guardar(d); }, [d]);

  if (!d) return <div className="py-40 text-center text-gris">Cargando panel…</div>;

  // Cambios con registro de actividad
  const cambiar = (f: (x: Datos) => Datos, que?: string) => {
    setD((prev) => {
      const nuevo = f(structuredClone(prev!));
      if (que && yo) nuevo.actividad = [{ t: Date.now(), quien: yo.nombre, que }, ...nuevo.actividad].slice(0, 40);
      return nuevo;
    });
    if (que) { setAviso(que); setTimeout(() => setAviso(""), 2600); }
  };

  if (!yo) return <Ingreso miembros={d.miembros} onEntrar={(m) => { setYo(m); setMod(PERMISOS[m.cargo][0] ?? "resumen"); }} />;

  const actual = d.miembros.find((m) => m.id === yo.id) ?? yo;
  const permitidos = PERMISOS[actual.cargo];
  const visible = permitidos.includes(mod) ? mod : permitidos[0];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24">
      <BannerPrueba onReiniciar={() => { if (confirmar()) { setD(datosIniciales()); setAviso("Panel reiniciado"); } }} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Menú lateral */}
        <aside className="h-max rounded-2xl border border-borde bg-panel p-4 lg:sticky lg:top-24">
          <div className="flex items-center gap-3 border-b border-borde pb-4">
            <span className="grid h-11 w-11 place-items-center rounded-full font-display text-lg text-white" style={{ background: COLOR_CARRERA[actual.carrera] }}>{actual.nombre[0]}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{actual.nombre}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-celeste">{actual.cargo}</p>
            </div>
          </div>
          {permitidos.length === 0 ? (
            <p className="mt-4 text-sm text-gris">Tu cuenta es de <b>Socio</b>: todavía no tienes permisos. El presidente debe asignarte un cargo.</p>
          ) : (
            <nav className="mt-3 space-y-1">
              {MODULOS.filter((m) => permitidos.includes(m.id)).map((m) => (
                <button key={m.id} onClick={() => setMod(m.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${visible === m.id ? "bg-noche font-semibold" : "text-gris hover:bg-noche/60 hover:text-tinta"}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-lg text-xs text-white" style={{ background: m.color }}>{m.icono}</span>{m.nombre}
                </button>
              ))}
            </nav>
          )}
          <div className="mt-4 border-t border-borde pt-4">
            <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-gris">Probar como otro miembro</label>
            <select className="mt-2 w-full rounded-lg border border-borde bg-noche px-2 py-2 text-sm" value={actual.id}
              onChange={(e) => { const m = d.miembros.find((x) => x.id === e.target.value)!; setYo(m); setMod(PERMISOS[m.cargo][0] ?? "resumen"); }}>
              {d.miembros.map((m) => <option key={m.id} value={m.id}>{m.cargo} · {m.nombre}</option>)}
            </select>
            <button onClick={() => setYo(null)} className="mt-3 w-full rounded-lg border border-borde py-2 text-sm text-gris hover:text-tinta">Cerrar sesión</button>
          </div>
        </aside>

        {/* Contenido */}
        <main className="min-w-0">
          {permitidos.length === 0 && <Vacio texto="Sin módulos asignados. Entra como Presidente y dale un cargo a esta persona en «Directiva y cargos»." />}
          {visible === "resumen" && <Resumen d={d} />}
          {visible === "directiva" && <Directiva d={d} yo={actual} cambiar={cambiar} />}
          {visible === "accesos" && <Accesos d={d} cambiar={cambiar} />}
          {visible === "horas" && <Horas d={d} yo={actual} cambiar={cambiar} />}
          {visible === "cursos" && <Cursos d={d} cambiar={cambiar} />}
          {visible === "pagos" && <Pagos d={d} cambiar={cambiar} />}
          {visible === "inventario" && <Inventario d={d} cambiar={cambiar} yo={actual} />}
          {visible === "comunicados" && <Comunicados d={d} cambiar={cambiar} />}
          {visible === "actas" && <Actas d={d} cambiar={cambiar} />}
        </main>
      </div>

      {aviso && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-carbon px-5 py-3 text-sm text-white shadow-xl">✓ {aviso}</div>}
    </div>
  );
}

function confirmar() { return window.confirm("¿Volver al estado inicial (solo la directiva oficial)? Se borra lo que registraste en este navegador."); }

type Cambiar = (f: (x: Datos) => Datos, que?: string) => void;

/* ---------- Piezas comunes ---------- */
function BannerPrueba({ onReiniciar }: { onReiniciar?: () => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-dashed border-[#F2A91E] bg-[#F2A91E]/10 px-5 py-3">
      <span className="rounded-full bg-[#F2A91E] px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-carbon">SIN SERVIDOR AÚN</span>
      <p className="flex-1 text-sm"><b>Directiva oficial 2027</b> según el acta del 11/12/2026. Lo que registres se guarda solo en este navegador hasta conectar la base de datos; el ingreso con Google todavía es de muestra.</p>
      {onReiniciar && <button onClick={onReiniciar} className="rounded-full border border-borde bg-panel px-4 py-1.5 text-sm hover:border-tinta">Reiniciar</button>}
    </div>
  );
}
function Titulo({ t, s, children }: { t: string; s?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><h2 className="text-3xl">{t}</h2>{s && <p className="mt-1 text-sm text-gris">{s}</p>}</div>{children}
    </div>
  );
}
function Caja({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-borde bg-panel p-5 ${className}`}>{children}</div>;
}
function Vacio({ texto }: { texto: string }) { return <Caja><p className="py-10 text-center text-gris">{texto}</p></Caja>; }
function Chip({ t, c }: { t: string; c: string }) { return <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-white" style={{ background: c }}>{t}</span>; }
const input = "w-full rounded-lg border border-borde bg-noche px-3 py-2 text-sm outline-none focus:border-celeste";
const boton = "rounded-full bg-celeste px-4 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-40";

/* ---------- Ingreso simulado ---------- */
function Ingreso({ miembros, onEntrar }: { miembros: Miembro[]; onEntrar: (m: Miembro) => void }) {
  const [paso, setPaso] = useState<"inicio" | "cuentas">("inicio");
  return (
    <div className="mx-auto max-w-xl px-4 pb-24">
      <BannerPrueba />
      <div className="mt-8 rounded-[28px] border border-borde bg-panel p-8 text-center shadow-xl">
        <p className="kicker text-celeste">Panel interno · SCEIME</p>
        <h1 className="mt-4 text-4xl">Iniciar <em className="acento text-celeste">sesión</em></h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-gris">Cuando conectemos la base de datos entrarás con tu propia cuenta de Google. Por ahora elige tu nombre de la directiva.</p>
        {paso === "inicio" ? (
          <button onClick={() => setPaso("cuentas")} className="mx-auto mt-8 flex items-center gap-3 rounded-full border border-borde bg-white px-6 py-3 font-semibold text-[#1f1f1f] shadow hover:shadow-lg">
            <svg viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.5Z" /><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0 0 12 23.5Z" /><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4l3.8-3Z" /><path fill="#EA4335" d="M12 5.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.8l3.8 3C6.5 7.1 9 5.1 12 5.1Z" /></svg>
            Continuar con Google (muestra)
          </button>
        ) : (
          <div className="mt-6 max-h-[420px] space-y-2 overflow-auto text-left">
            {miembros.map((m) => (
              <button key={m.id} onClick={() => onEntrar(m)} className="flex w-full items-center gap-3 rounded-xl border border-borde px-4 py-3 hover:border-celeste hover:bg-noche/50">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm text-white" style={{ background: COLOR_CARRERA[m.carrera] }}>{m.nombre[0]}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{m.nombre}</span><span className="block truncate text-xs text-gris">{m.correo}</span></span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-celeste">{m.cargo}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-6 text-center text-xs text-gris">Entra como cualquier miembro de la directiva para ver qué módulos le corresponden a su cargo.</p>
    </div>
  );
}

/* ---------- Resumen ---------- */
function Resumen({ d }: { d: Datos }) {
  const dentro = d.accesos.filter((a) => !a.salida).length;
  const horasMes = d.turnos.reduce((s, t) => s + t.horas, 0);
  const pend = d.pagos.filter((p) => p.estado === "Pendiente");
  const ingresos = d.pagos.filter((p) => p.estado === "Aprobado").reduce((s, p) => s + p.monto, 0);
  const tarjetas = [
    { n: d.miembros.filter((m) => m.cargo !== "Socio").length, t: "miembros con cargo", c: "#E84848" },
    { n: dentro, t: "personas en el laboratorio", c: "#6CB33F" },
    { n: horasMes, t: "horas de voluntariado", c: "#F2A91E" },
    { n: pend.length, t: "pagos por revisar", c: "#1C8463" },
  ];
  const porCarrera = (["MEC", "ELM", "MTR", "ATZ", "—"] as const).map((k) => ({ k, n: d.miembros.filter((m) => m.carrera === k).length }));
  const max = Math.max(...porCarrera.map((x) => x.n), 1);
  return (
    <>
      <Titulo t="Resumen" s="Cómo va la sociedad hoy." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tarjetas.map((x) => (
          <Caja key={x.t}><p className="font-display text-5xl">{x.n}</p><span className="mt-3 block h-[2px] w-8" style={{ background: x.c }} /><p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gris">{x.t}</p></Caja>
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Caja>
          <h3 className="text-xl">Miembros por carrera</h3>
          <div className="mt-4 space-y-3">
            {porCarrera.map((x) => (
              <div key={x.k} className="flex items-center gap-3">
                <span className="w-14 font-mono text-xs" style={{ color: COLOR_CARRERA[x.k] }}>{x.k === "—" ? "sin dato" : x.k}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-noche"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${(x.n / max) * 100}%`, background: COLOR_CARRERA[x.k] }} /></div>
                <span className="w-6 text-right text-sm">{x.n}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-gris">Ingresos aprobados: <b className="text-tinta">Bs {ingresos}</b> · Cursos activos: <b className="text-tinta">{d.cursos.filter((c) => c.estado === "Inscripciones abiertas").length}</b></p>
        </Caja>
        <Caja>
          <h3 className="text-xl">Actividad reciente</h3>
          <ul className="mt-3 max-h-64 space-y-2 overflow-auto text-sm">
            {d.actividad.length === 0 && <li className="text-gris">Todavía no hay actividad registrada.</li>}
            {d.actividad.map((a, i) => (
              <li key={i} className="flex gap-3 border-b border-borde pb-2 last:border-0"><span className="font-mono text-xs text-gris">{fmtHora(a.t)}</span><span><b>{a.quien}</b> {a.que}</span></li>
            ))}
          </ul>
        </Caja>
      </div>
    </>
  );
}

/* ---------- Directiva y cargos ---------- */
function Directiva({ d, yo, cambiar }: { d: Datos; yo: Miembro; cambiar: Cambiar }) {
  const [f, setF] = useState({ nombre: "", correo: "", carrera: "MEC" as Miembro["carrera"] });
  const esPresi = yo.cargo === "Presidente";
  return (
    <>
      <Titulo t="Directiva y cargos" s={esPresi ? "Asigna o quita cargos. El cambio se aplica al instante en lo que esa persona puede ver." : "Solo el Presidente puede cambiar cargos. Tú puedes agregar socios."} />
      <Caja className="mb-4">
        <h3 className="text-lg">Agregar miembro</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_110px_auto]">
          <input className={input} placeholder="Nombre" value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} />
          <input className={input} placeholder="correo@gmail.com" value={f.correo} onChange={(e) => setF({ ...f, correo: e.target.value })} />
          <select className={input} value={f.carrera} onChange={(e) => setF({ ...f, carrera: e.target.value as Miembro["carrera"] })}>{["MEC", "ELM", "MTR", "ATZ"].map((c) => <option key={c}>{c}</option>)}</select>
          <button className={boton} disabled={!f.nombre.trim()} onClick={() => { cambiar((x) => ({ ...x, miembros: [...x.miembros, { id: id(), nombre: f.nombre.trim(), correo: f.correo || "sin correo", carrera: f.carrera, cargo: "Socio", desde: new Date().toISOString().slice(0, 10) }] }), `agregó a ${f.nombre} como socio`); setF({ nombre: "", correo: "", carrera: "MEC" }); }}>Agregar</button>
        </div>
      </Caja>
      <Caja className="overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-borde text-left font-mono text-[10px] uppercase tracking-[0.15em] text-gris"><th className="p-4">Nombre</th><th>Carrera</th><th>Cargo</th><th>Ve</th><th></th></tr></thead>
          <tbody>
            {d.miembros.map((m) => (
              <tr key={m.id} className="border-b border-borde last:border-0">
                <td className="p-4"><p className="font-medium">{m.nombre}</p>
                  {esPresi ? <input className="mt-1 w-full max-w-[220px] rounded-md border border-transparent bg-transparent px-1 text-xs text-gris hover:border-borde focus:border-celeste" defaultValue={m.correo === "por registrar" ? "" : m.correo} placeholder="correo de Google (por registrar)"
                    onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== m.correo) cambiar((x) => ({ ...x, miembros: x.miembros.map((y) => (y.id === m.id ? { ...y, correo: v } : y)) }), `registró el correo de ${m.nombre}`); }} />
                  : <p className="text-xs text-gris">{m.correo}</p>}</td>
                <td>
                  {esPresi ? (
                    <select className="rounded-lg border border-borde bg-noche px-2 py-1.5 text-xs" value={m.carrera}
                      onChange={(e) => cambiar((x) => ({ ...x, miembros: x.miembros.map((y) => (y.id === m.id ? { ...y, carrera: e.target.value as Miembro["carrera"] } : y)) }), `actualizó la carrera de ${m.nombre}`)}>
                      {["—", "MEC", "ELM", "MTR", "ATZ"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  ) : <Chip t={m.carrera} c={COLOR_CARRERA[m.carrera]} />}
                </td>
                <td>
                  {esPresi && m.id !== yo.id ? (
                    <select className="rounded-lg border border-borde bg-noche px-2 py-1.5" value={m.cargo}
                      onChange={(e) => cambiar((x) => ({ ...x, miembros: x.miembros.map((y) => (y.id === m.id ? { ...y, cargo: e.target.value as Cargo } : y)) }), `cambió el cargo de ${m.nombre} a ${e.target.value}`)}>
                      {CARGOS.filter((c) => c !== "Presidente").map((c) => <option key={c}>{c}</option>)}
                    </select>
                  ) : <span className="font-mono text-xs uppercase tracking-[0.12em] text-celeste">{m.cargo}</span>}
                </td>
                <td className="max-w-[220px] text-xs text-gris">{PERMISOS[m.cargo].length ? PERMISOS[m.cargo].map((p) => MODULOS.find((x) => x.id === p)!.nombre).join(", ") : "Nada aún"}</td>
                <td className="pr-4 text-right">
                  {esPresi && m.id !== yo.id && <button className="text-xs text-gris hover:text-[#C9302C]" onClick={() => cambiar((x) => ({ ...x, miembros: x.miembros.filter((y) => y.id !== m.id) }), `quitó a ${m.nombre}`)}>Quitar</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Caja>
      {esPresi && <p className="mt-4 text-sm text-gris">Anota el correo de Google de cada miembro: con ese correo podrá entrar cuando la base de datos esté conectada. Al terminar la gestión, desde aquí se traspasa el cargo de Presidente.</p>}
    </>
  );
}

/* ---------- Entradas y salidas ---------- */
function Accesos({ d, cambiar }: { d: Datos; cambiar: Cambiar }) {
  const [p, setP] = useState(""); const [m, setM] = useState("Usar impresora 3D");
  const quien = "voluntario de turno";
  const dentro = d.accesos.filter((a) => !a.salida);
  return (
    <>
      <Titulo t="Entradas y salidas" s="El voluntario de turno registra quién entra al laboratorio y a qué hora sale." />
      <Caja className="mb-4">
        <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <input className={input} placeholder="Nombre de quien entra" value={p} onChange={(e) => setP(e.target.value)} />
          <select className={input} value={m} onChange={(e) => setM(e.target.value)}>{["Usar impresora 3D", "Proyecto personal", "Curso o taller", "Reunión", "Consulta"].map((x) => <option key={x}>{x}</option>)}</select>
          <button className={boton} disabled={!p.trim()} onClick={() => { cambiar((x) => ({ ...x, accesos: [{ id: id(), persona: p.trim(), motivo: m, entrada: Date.now(), registro: quien }, ...x.accesos] }), `registró la entrada de ${p}`); setP(""); }}>Registrar entrada</button>
        </div>
      </Caja>
      <div className="grid gap-4 xl:grid-cols-2">
        <Caja>
          <h3 className="flex items-center gap-2 text-xl"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#6CB33F]" />Ahora en el laboratorio ({dentro.length})</h3>
          <ul className="mt-3 space-y-2">
            {dentro.length === 0 && <li className="text-sm text-gris">Nadie adentro.</li>}
            {dentro.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 rounded-xl bg-noche/60 px-4 py-3 text-sm">
                <span><b>{a.persona}</b><span className="block text-xs text-gris">{a.motivo} · entró {fmtHora(a.entrada)}</span></span>
                <button className="rounded-full border border-borde px-3 py-1 text-xs hover:border-tinta" onClick={() => cambiar((x) => ({ ...x, accesos: x.accesos.map((y) => (y.id === a.id ? { ...y, salida: Date.now() } : y)) }), `registró la salida de ${a.persona}`)}>Marcar salida</button>
              </li>
            ))}
          </ul>
        </Caja>
        <Caja>
          <h3 className="text-xl">Historial de hoy</h3>
          <ul className="mt-3 max-h-72 space-y-1 overflow-auto text-sm">
            {d.accesos.filter((a) => a.salida).length === 0 && <li className="text-gris">Sin salidas registradas.</li>}
            {d.accesos.filter((a) => a.salida).map((a) => (
              <li key={a.id} className="flex justify-between border-b border-borde py-2 last:border-0"><span>{a.persona}<span className="block text-xs text-gris">{a.motivo}</span></span><span className="font-mono text-xs text-gris">{fmtHora(a.entrada)} → {fmtHora(a.salida)}</span></li>
            ))}
          </ul>
        </Caja>
      </div>
    </>
  );
}

/* ---------- Banco de horas ---------- */
function Horas({ d, yo, cambiar }: { d: Datos; yo: Miembro; cambiar: Cambiar }) {
  const [f, setF] = useState({ horas: 2, tarea: "" });
  const gente = d.miembros.filter((m) => m.cargo === "Voluntario" || m.cargo === "Pasante");
  const total = (n: string) => d.turnos.filter((t) => t.persona === n).reduce((s, t) => s + t.horas, 0);
  const META = 40;
  const propio = yo.cargo === "Pasante" || yo.cargo === "Voluntario";
  return (
    <>
      <Titulo t="Banco de horas" s={`Horas acumuladas de voluntarios y pasantes. Meta: ${META} horas para el certificado (ajustable).`} />
      {propio && (
        <Caja className="mb-4">
          <h3 className="text-lg">Registrar mis horas</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-[100px_1fr_auto]">
            <input type="number" min={1} max={12} className={input} value={f.horas} onChange={(e) => setF({ ...f, horas: Number(e.target.value) })} />
            <input className={input} placeholder="¿Qué hiciste?" value={f.tarea} onChange={(e) => setF({ ...f, tarea: e.target.value })} />
            <button className={boton} disabled={!f.tarea.trim()} onClick={() => { cambiar((x) => ({ ...x, turnos: [...x.turnos, { id: id(), persona: yo.nombre, fecha: new Date().toISOString().slice(0, 10), horas: f.horas, tarea: f.tarea }] }), `registró ${f.horas} h: ${f.tarea}`); setF({ horas: 2, tarea: "" }); }}>Guardar</button>
          </div>
        </Caja>
      )}
      <Caja>
        <div className="space-y-4">
          {gente.length === 0 && <p className="text-sm text-gris">Aún no hay voluntarios ni pasantes. Agrégalos en «Directiva y cargos» con ese cargo.</p>}
          {gente.map((g) => {
            const h = total(g.nombre);
            return (
              <div key={g.id}>
                <div className="flex justify-between text-sm"><span><b>{g.nombre}</b> <span className="text-xs text-gris">· {g.cargo}</span></span><span className="font-mono">{h} / {META} h</span></div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-noche"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, (h / META) * 100)}%`, background: h >= META ? "#6CB33F" : "#F2A91E" }} /></div>
              </div>
            );
          })}
        </div>
      </Caja>
      <Caja className="mt-4">
        <h3 className="text-xl">Últimos turnos</h3>
        <ul className="mt-3 space-y-1 text-sm">
          {d.turnos.length === 0 && <li className="text-gris">Sin turnos registrados.</li>}
          {[...d.turnos].reverse().slice(0, 8).map((t) => <li key={t.id} className="flex justify-between border-b border-borde py-2 last:border-0"><span>{t.persona}<span className="block text-xs text-gris">{t.tarea}</span></span><span className="font-mono text-xs text-gris">{fmtFecha(t.fecha)} · {t.horas} h</span></li>)}
        </ul>
      </Caja>
    </>
  );
}

/* ---------- Cursos y seminarios ---------- */
function Cursos({ d, cambiar }: { d: Datos; cambiar: Cambiar }) {
  const vacio: Omit<Curso, "id" | "inscritos"> = { tipo: "Curso", titulo: "", fecha: new Date().toISOString().slice(0, 10), cupos: 20, precio: 0, estado: "Borrador" };
  const [f, setF] = useState(vacio);
  const color = { Borrador: "#757575", "Inscripciones abiertas": "#6CB33F", Finalizado: "#2B8FD0" } as const;
  return (
    <>
      <Titulo t="Cursos y seminarios" s="Crea un curso, abre inscripciones y mira cuántos cupos quedan." />
      <Caja className="mb-4">
        <h3 className="text-lg">Nuevo</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-[120px_1fr_150px_90px_90px_auto]">
          <select className={input} value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value as Curso["tipo"] })}>{["Curso", "Seminario", "Taller"].map((x) => <option key={x}>{x}</option>)}</select>
          <input className={input} placeholder="Título" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} />
          <input type="date" className={input} value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} />
          <input type="number" className={input} title="Cupos" value={f.cupos} onChange={(e) => setF({ ...f, cupos: Number(e.target.value) })} />
          <input type="number" className={input} title="Precio Bs" value={f.precio} onChange={(e) => setF({ ...f, precio: Number(e.target.value) })} />
          <button className={boton} disabled={!f.titulo.trim()} onClick={() => { cambiar((x) => ({ ...x, cursos: [{ ...f, id: id(), inscritos: 0, titulo: f.titulo.trim() }, ...x.cursos] }), `creó el ${f.tipo.toLowerCase()} «${f.titulo}»`); setF(vacio); }}>Crear</button>
        </div>
      </Caja>
      {d.cursos.length === 0 && <Vacio texto="Todavía no hay cursos ni seminarios. Crea el primero arriba." />}
      <div className="grid gap-4 md:grid-cols-2">
        {d.cursos.map((c) => {
          const lleno = c.inscritos >= c.cupos;
          return (
            <Caja key={c.id}>
              <div className="flex items-start justify-between gap-2"><Chip t={c.tipo.toUpperCase()} c="#8AA0F0" /><Chip t={lleno && c.estado !== "Finalizado" ? "LLENO" : c.estado.toUpperCase()} c={lleno && c.estado !== "Finalizado" ? "#C9302C" : color[c.estado]} /></div>
              <h3 className="mt-3 text-xl leading-snug">{c.titulo}</h3>
              <p className="mt-1 text-sm text-gris">{fmtFecha(c.fecha)} · {bs(c.precio)}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-noche"><div className="h-full rounded-full bg-celeste transition-all duration-700" style={{ width: `${Math.min(100, (c.inscritos / c.cupos) * 100)}%` }} /></div>
              <p className="mt-1 font-mono text-xs text-gris">{c.inscritos} / {c.cupos} inscritos</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {c.estado === "Borrador" && <button className="rounded-full border border-borde px-3 py-1.5 hover:border-tinta" onClick={() => cambiar((x) => ({ ...x, cursos: x.cursos.map((y) => (y.id === c.id ? { ...y, estado: "Inscripciones abiertas" } : y)) }), `abrió inscripciones de «${c.titulo}»`)}>Abrir inscripciones</button>}
                {c.estado === "Inscripciones abiertas" && !lleno && <button className="rounded-full border border-borde px-3 py-1.5 hover:border-tinta" onClick={() => cambiar((x) => ({ ...x, cursos: x.cursos.map((y) => (y.id === c.id ? { ...y, inscritos: y.inscritos + 1 } : y)) }), `sumó un inscrito en «${c.titulo}»`)}>+ 1 inscrito</button>}
                {c.estado === "Inscripciones abiertas" && <button className="rounded-full border border-borde px-3 py-1.5 hover:border-tinta" onClick={() => cambiar((x) => ({ ...x, cursos: x.cursos.map((y) => (y.id === c.id ? { ...y, estado: "Finalizado" } : y)) }), `finalizó «${c.titulo}»`)}>Finalizar</button>}
                <button className="rounded-full px-3 py-1.5 text-gris hover:text-[#C9302C]" onClick={() => cambiar((x) => ({ ...x, cursos: x.cursos.filter((y) => y.id !== c.id) }), `eliminó «${c.titulo}»`)}>Eliminar</button>
              </div>
            </Caja>
          );
        })}
      </div>
    </>
  );
}

/* ---------- Pagos ---------- */
function Pagos({ d, cambiar }: { d: Datos; cambiar: Cambiar }) {
  const [filtro, setFiltro] = useState<"Pendiente" | "Aprobado" | "Rechazado" | "Todos">("Pendiente");
  const [np, setNp] = useState({ persona: "", concepto: "", monto: 0 });
  const lista = d.pagos.filter((p) => filtro === "Todos" || p.estado === filtro);
  const total = d.pagos.filter((p) => p.estado === "Aprobado").reduce((s, p) => s + p.monto, 0);
  const col = { Pendiente: "#F2A91E", Aprobado: "#6CB33F", Rechazado: "#C9302C" } as const;
  return (
    <>
      <Titulo t="Pagos" s="Finanzas registra los pagos del formulario de Google (comprobante QR) y los aprueba o rechaza.">
        <p className="rounded-full border border-borde bg-panel px-4 py-2 text-sm">Total aprobado: <b>Bs {total}</b></p>
      </Titulo>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["Pendiente", "Aprobado", "Rechazado", "Todos"] as const).map((x) => (
          <button key={x} onClick={() => setFiltro(x)} className={`rounded-full px-4 py-1.5 text-sm ${filtro === x ? "bg-carbon text-white" : "border border-borde"}`}>{x} ({x === "Todos" ? d.pagos.length : d.pagos.filter((p) => p.estado === x).length})</button>
        ))}
      </div>
      <Caja className="mb-4">
        <h3 className="text-lg">Registrar pago recibido</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_110px_auto]">
          <input className={input} placeholder="Quién pagó" value={np.persona} onChange={(e) => setNp({ ...np, persona: e.target.value })} />
          <input className={input} placeholder="Concepto (curso, cuota…)" value={np.concepto} onChange={(e) => setNp({ ...np, concepto: e.target.value })} />
          <input type="number" min={0} className={input} placeholder="Bs" value={np.monto} onChange={(e) => setNp({ ...np, monto: Number(e.target.value) })} />
          <button className={boton} disabled={!np.persona.trim() || !np.concepto.trim() || np.monto <= 0} onClick={() => { cambiar((x) => ({ ...x, pagos: [{ id: id(), persona: np.persona.trim(), concepto: np.concepto.trim(), monto: np.monto, fecha: new Date().toISOString().slice(0, 10), estado: "Pendiente" }, ...x.pagos] }), `registró un pago de ${np.persona}`); setNp({ persona: "", concepto: "", monto: 0 }); }}>Registrar</button>
        </div>
      </Caja>
      <Caja className="p-0">
        {lista.length === 0 ? <p className="p-8 text-center text-gris">No hay pagos aquí.</p> : (
          <ul>
            {lista.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-4 border-b border-borde p-4 last:border-0">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-noche font-mono text-[9px] text-gris" title="Comprobante">QR</div>
                <div className="min-w-0 flex-1"><p className="font-medium">{p.persona}</p><p className="text-xs text-gris">{p.concepto} · {fmtFecha(p.fecha)}</p></div>
                <p className="font-display text-2xl">Bs {p.monto}</p>
                {p.estado === "Pendiente" ? (
                  <div className="flex gap-2">
                    <button className="rounded-full bg-[#6CB33F] px-4 py-1.5 text-sm font-semibold text-white" onClick={() => cambiar((x) => ({ ...x, pagos: x.pagos.map((y) => (y.id === p.id ? { ...y, estado: "Aprobado" } : y)) }), `aprobó el pago de ${p.persona}`)}>Aprobar</button>
                    <button className="rounded-full border border-borde px-4 py-1.5 text-sm" onClick={() => cambiar((x) => ({ ...x, pagos: x.pagos.map((y) => (y.id === p.id ? { ...y, estado: "Rechazado" } : y)) }), `rechazó el pago de ${p.persona}`)}>Rechazar</button>
                  </div>
                ) : <Chip t={p.estado.toUpperCase()} c={col[p.estado]} />}
              </li>
            ))}
          </ul>
        )}
      </Caja>
    </>
  );
}

/* ---------- Inventario y reservas ---------- */
function Inventario({ d, cambiar, yo }: { d: Datos; cambiar: Cambiar; yo: Miembro }) {
  const [ne, setNe] = useState({ nombre: "", tipo: "Impresión 3D" });
  const [res, setRes] = useState<{ eq: string; dia: string; hora: string }>({ eq: "", dia: new Date().toISOString().slice(0, 10), hora: "10:00" });
  const col = { Disponible: "#6CB33F", "En uso": "#F2A91E", Mantenimiento: "#C9302C" } as const;
  const sig = { Disponible: "En uso", "En uso": "Mantenimiento", Mantenimiento: "Disponible" } as const;
  return (
    <>
      <Titulo t="Inventario y reservas" s="Estado de equipos y espacios. Toca el estado para cambiarlo; reserva un horario." />
      <Caja className="mb-4">
        <h3 className="text-lg">Agregar equipo o espacio</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_180px_auto]">
          <input className={input} placeholder="Nombre (ej. Impresora 3D Ender 3)" value={ne.nombre} onChange={(e) => setNe({ ...ne, nombre: e.target.value })} />
          <select className={input} value={ne.tipo} onChange={(e) => setNe({ ...ne, tipo: e.target.value })}>{["Impresión 3D", "Electrónica", "Medición", "Herramienta", "Espacio"].map((x) => <option key={x}>{x}</option>)}</select>
          <button className={boton} disabled={!ne.nombre.trim()} onClick={() => { cambiar((x) => ({ ...x, equipos: [...x.equipos, { id: id(), nombre: ne.nombre.trim(), tipo: ne.tipo, estado: "Disponible", reservas: [] }] }), `agregó ${ne.nombre} al inventario`); setNe({ ...ne, nombre: "" }); }}>Agregar</button>
        </div>
      </Caja>
      {d.equipos.length === 0 && <Vacio texto="El inventario está vacío. Agrega el primer equipo arriba." />}
      <div className="grid gap-4 md:grid-cols-2">
        {d.equipos.map((e) => (
          <Caja key={e.id}>
            <div className="flex items-start justify-between gap-2">
              <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gris">{e.tipo}</p><h3 className="mt-1 text-xl">{e.nombre}</h3></div>
              <button title="Cambiar estado" onClick={() => cambiar((x) => ({ ...x, equipos: x.equipos.map((y) => (y.id === e.id ? { ...y, estado: sig[e.estado] } : y)) }), `marcó ${e.nombre} como ${sig[e.estado]}`)}><Chip t={e.estado.toUpperCase()} c={col[e.estado]} /></button>
            </div>
            <ul className="mt-3 space-y-1 text-sm">
              {e.reservas.length === 0 && <li className="text-xs text-gris">Sin reservas.</li>}
              {e.reservas.map((r) => <li key={r.id} className="flex justify-between rounded-lg bg-noche/60 px-3 py-2 text-xs"><span>{r.persona}</span><span className="font-mono text-gris">{fmtFecha(r.dia)} · {r.hora}</span></li>)}
            </ul>
            {res.eq === e.id ? (
              <div className="mt-3 grid grid-cols-[1fr_90px_auto] gap-2">
                <input type="date" className={input} value={res.dia} onChange={(x) => setRes({ ...res, dia: x.target.value })} />
                <input type="time" className={input} value={res.hora} onChange={(x) => setRes({ ...res, hora: x.target.value })} />
                <button className={boton} onClick={() => { cambiar((x) => ({ ...x, equipos: x.equipos.map((y) => (y.id === e.id ? { ...y, reservas: [...y.reservas, { id: id(), persona: yo.nombre, dia: res.dia, hora: res.hora }] } : y)) }), `reservó ${e.nombre}`); setRes({ ...res, eq: "" }); }}>OK</button>
              </div>
            ) : <button disabled={e.estado === "Mantenimiento"} className="mt-3 rounded-full border border-borde px-4 py-1.5 text-sm hover:border-tinta disabled:opacity-40" onClick={() => setRes({ ...res, eq: e.id })}>Reservar</button>}
          </Caja>
        ))}
      </div>
    </>
  );
}

/* ---------- Comunicados ---------- */
function Comunicados({ d, cambiar }: { d: Datos; cambiar: Cambiar }) {
  const [f, setF] = useState({ titulo: "", texto: "" });
  return (
    <>
      <Titulo t="Comunicados" s="Escribe un aviso y márcalo como publicado. (Saldrá en la página pública cuando conectemos la base de datos.)" />
      <Caja className="mb-4">
        <input className={input} placeholder="Título" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} />
        <textarea className={`${input} mt-2 h-24`} placeholder="Texto del comunicado" value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} />
        <button className={`${boton} mt-2`} disabled={!f.titulo.trim()} onClick={() => { cambiar((x) => ({ ...x, avisos: [{ id: id(), titulo: f.titulo.trim(), texto: f.texto, fecha: new Date().toISOString().slice(0, 10), publicado: false }, ...x.avisos] }), `redactó «${f.titulo}»`); setF({ titulo: "", texto: "" }); }}>Guardar borrador</button>
      </Caja>
      <div className="space-y-3">
        {d.avisos.length === 0 && <Vacio texto="Sin comunicados todavía." />}
        {d.avisos.map((a) => (
          <Caja key={a.id} className="flex flex-wrap items-start gap-4">
            <div className="min-w-0 flex-1"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gris">{fmtFecha(a.fecha)}</p><h3 className="mt-1 text-xl">{a.titulo}</h3><p className="mt-1 text-sm text-gris">{a.texto}</p></div>
            <button onClick={() => cambiar((x) => ({ ...x, avisos: x.avisos.map((y) => (y.id === a.id ? { ...y, publicado: !y.publicado } : y)) }), `${a.publicado ? "despublicó" : "publicó"} «${a.titulo}»`)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${a.publicado ? "bg-[#6CB33F] text-white" : "border border-borde"}`}>{a.publicado ? "Publicado ✓" : "Publicar"}</button>
          </Caja>
        ))}
      </div>
    </>
  );
}

/* ---------- Actas ---------- */
function Actas({ d, cambiar }: { d: Datos; cambiar: Cambiar }) {
  const [f, setF] = useState({ tema: "", asistentes: 8, acuerdos: "" });
  return (
    <>
      <Titulo t="Reuniones y actas" s="Registro de cada reunión de directiva con sus acuerdos." />
      <Caja className="mb-4">
        <div className="grid gap-2 sm:grid-cols-[1fr_120px]">
          <input className={input} placeholder="Tema de la reunión" value={f.tema} onChange={(e) => setF({ ...f, tema: e.target.value })} />
          <input type="number" className={input} title="Asistentes" value={f.asistentes} onChange={(e) => setF({ ...f, asistentes: Number(e.target.value) })} />
        </div>
        <textarea className={`${input} mt-2 h-20`} placeholder="Acuerdos" value={f.acuerdos} onChange={(e) => setF({ ...f, acuerdos: e.target.value })} />
        <button className={`${boton} mt-2`} disabled={!f.tema.trim()} onClick={() => { cambiar((x) => ({ ...x, actas: [{ id: id(), fecha: new Date().toISOString().slice(0, 10), tema: f.tema.trim(), asistentes: f.asistentes, acuerdos: f.acuerdos }, ...x.actas] }), `registró el acta «${f.tema}»`); setF({ tema: "", asistentes: 8, acuerdos: "" }); }}>Guardar acta</button>
      </Caja>
      <ol className="relative space-y-4 border-l-2 border-borde pl-6">
        {d.actas.map((a, i) => (
          <li key={a.id} className="relative">
            <span className="absolute -left-[31px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-[#A86F0A] bg-panel" />
            <Caja>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gris">Acta n.º {d.actas.length - i} · {fmtFecha(a.fecha)}{a.asistentes ? ` · ${a.asistentes} asistentes` : ""}</p>
              <h3 className="mt-1 text-xl">{a.tema}</h3>
              <p className="mt-2 text-sm text-gris">{a.acuerdos || "Sin acuerdos registrados."}</p>
            </Caja>
          </li>
        ))}
      </ol>
    </>
  );
}

