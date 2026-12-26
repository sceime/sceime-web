// Conexión con la base de datos de la SCEIME (Supabase).
// La clave publicable está hecha para ir en la página: lo que cada persona puede ver o cambiar
// lo deciden las reglas de seguridad de la base de datos (RLS), no esta clave.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Datos } from "./simulador";

export const NUBE = {
  url: "https://dkokrwmgylumhnlvruhl.supabase.co",
  clave: "sb_publishable_bqo1T5FK0pzMk1HGVU0pIw_ThPQNejV",
  volver: "https://sceime.netlify.app/panel",
};

let cliente: SupabaseClient | null = null;
export function nube() {
  if (!cliente) cliente = createClient(NUBE.url, NUBE.clave, { auth: { persistSession: true, detectSessionInUrl: true } });
  return cliente;
}

type Tabla = "miembros" | "accesos" | "turnos" | "cursos" | "pagos" | "equipos" | "avisos" | "actas";
const TABLAS: Tabla[] = ["miembros", "accesos", "turnos", "cursos", "pagos", "equipos", "avisos", "actas"];

// Columnas que la página escribe en cada tabla (el resto lo maneja la base de datos).
const COLUMNAS: Record<Tabla, string[]> = {
  miembros: ["id", "nombre", "correo", "carrera", "cargo", "desde"], // "fundador" y "webmaster" solo se leen
  accesos: ["id", "persona", "motivo", "entrada", "salida", "registro"],
  turnos: ["id", "persona", "fecha", "horas", "tarea"],
  cursos: ["id", "tipo", "titulo", "fecha", "cupos", "inscritos", "precio", "estado"],
  pagos: ["id", "persona", "concepto", "monto", "fecha", "estado"],
  equipos: ["id", "nombre", "tipo", "estado", "reservas"],
  avisos: ["id", "titulo", "texto", "fecha", "publicado"],
  actas: ["id", "fecha", "tema", "asistentes", "acuerdos"],
};

const limpiar = (t: Tabla, o: Record<string, unknown>) => {
  const r: Record<string, unknown> = {};
  for (const k of COLUMNAS[t]) if (o[k] !== undefined) r[k] = k === "correo" && (o[k] === "" || o[k] === "por registrar") ? null : o[k];
  return r;
};

/** Trae todo lo que el usuario tiene permiso de ver. Lo que no puede ver llega vacío. */
export async function traer(): Promise<Datos & { usuarios: Record<string, string> }> {
  const sb = nube();
  const res = await Promise.all(TABLAS.map((t) => sb.from(t).select("*")));
  const act = await sb.from("actividad").select("t, quien, que").order("t", { ascending: false }).limit(40);
  const d = Object.fromEntries(TABLAS.map((t, i) => [t, (res[i].data ?? []) as unknown[]])) as unknown as Datos;
  const usuarios: Record<string, string> = {};
  for (const m of (res[0].data ?? []) as { id: string; usuario: string | null; correo: string | null }[]) {
    if (m.usuario) usuarios[m.usuario] = m.id;
    if (!m.correo) (m as { correo: string }).correo = "por registrar";
  }
  d.actividad = (act.data ?? []) as Datos["actividad"];
  // Webmaster: cargo técnico fijo que mantiene la página y la base de datos (no cambia con la directiva).
  const web = await sb.from("webmaster").select("usuario");
  const ids = new Set(((web.error ? [] : web.data) ?? []).map((w: { usuario: string }) => usuarios[w.usuario]).filter(Boolean));
  for (const m of d.miembros) if (ids.has(m.id)) m.webmaster = true;
  return { ...d, usuarios };
}

/** Compara el antes y el después y guarda solo lo que cambió. Devuelve el primer error, si hubo. */
export async function sincronizar(antes: Datos, despues: Datos): Promise<string | null> {
  const sb = nube();
  for (const t of TABLAS) {
    const a = new Map((antes[t] as unknown as Record<string, unknown>[]).map((x) => [x.id as string, x]));
    const b = new Map((despues[t] as unknown as Record<string, unknown>[]).map((x) => [x.id as string, x]));
    for (const [id, x] of b) {
      const previo = a.get(id);
      if (!previo) {
        const { error } = await sb.from(t).insert(limpiar(t, x));
        if (error) return traducir(error.message);
      } else if (JSON.stringify(limpiar(t, previo)) !== JSON.stringify(limpiar(t, x))) {
        const cambios: Record<string, unknown> = {};
        const lx = limpiar(t, x), lp = limpiar(t, previo);
        for (const k of Object.keys(lx)) if (JSON.stringify(lx[k]) !== JSON.stringify(lp[k])) cambios[k] = lx[k];
        if (t === "miembros" && cambios.correo === "por registrar") delete cambios.correo;
        if (Object.keys(cambios).length) {
          const { error, count } = await sb.from(t).update(cambios, { count: "exact" }).eq("id", id);
          if (error) return traducir(error.message);
          if (count === 0) return "No tienes permiso para cambiar eso.";
        }
      }
    }
    for (const id of a.keys()) if (!b.has(id)) {
      const { error, count } = await sb.from(t).delete({ count: "exact" }).eq("id", id);
      if (error) return traducir(error.message);
      if (count === 0) return "No tienes permiso para quitar eso.";
    }
  }
  return null;
}

export async function anotar(quien: string, que: string) {
  await nube().from("actividad").insert({ t: Date.now(), quien, que });
}

function traducir(m: string) {
  if (/row-level security|permission denied/i.test(m)) return "No tienes permiso para hacer eso con tu cargo.";
  if (/duplicate key|unique/i.test(m)) return "Ese correo ya está registrado para otro miembro.";
  return `No se pudo guardar: ${m}`;
}
