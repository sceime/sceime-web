// Panel de la directiva. La mesa directiva es la OFICIAL 2027 (Acta del 11/12/2026).
// Mientras no exista la base de datos en Supabase, los registros se guardan solo en el navegador.

export type Cargo =
  | "Fundador" | "Presidente" | "Vicepresidente" | "Sec. General" | "Sec. Finanzas" | "Sec. Actas"
  | "Vocal 1" | "Vocal 2" | "Voluntario" | "Pasante" | "Socio";

export const CARGOS: Cargo[] = ["Fundador", "Presidente", "Vicepresidente", "Sec. General", "Sec. Finanzas", "Sec. Actas", "Vocal 1", "Vocal 2", "Voluntario", "Pasante", "Socio"];

export type Modulo = "resumen" | "directiva" | "accesos" | "horas" | "cursos" | "pagos" | "inventario" | "comunicados" | "actas";

export const MODULOS: { id: Modulo; nombre: string; icono: string; color: string }[] = [
  { id: "resumen", nombre: "Resumen", icono: "◎", color: "#3291C4" },
  { id: "directiva", nombre: "Directiva y cargos", icono: "♛", color: "#E84848" },
  { id: "accesos", nombre: "Entradas y salidas", icono: "⇄", color: "#6CB33F" },
  { id: "horas", nombre: "Banco de horas", icono: "◷", color: "#F2A91E" },
  { id: "cursos", nombre: "Cursos y seminarios", icono: "▤", color: "#8AA0F0" },
  { id: "pagos", nombre: "Pagos", icono: "$", color: "#1C8463" },
  { id: "inventario", nombre: "Inventario y reservas", icono: "⚙", color: "#D2452B" },
  { id: "comunicados", nombre: "Comunicados", icono: "✎", color: "#2B8FD0" },
  { id: "actas", nombre: "Reuniones y actas", icono: "☰", color: "#A86F0A" },
];

/** Qué módulos ve cada cargo. Fundador y Presidente ven todo; el Fundador es permanente y nadie más puede quitarlo. */
export const PERMISOS: Record<Cargo, Modulo[]> = {
  Fundador: ["resumen", "directiva", "accesos", "horas", "cursos", "pagos", "inventario", "comunicados", "actas"],
  Presidente: ["resumen", "directiva", "accesos", "horas", "cursos", "pagos", "inventario", "comunicados", "actas"],
  Vicepresidente: ["resumen", "accesos", "horas", "cursos", "pagos", "inventario", "comunicados", "actas"],
  "Sec. General": ["resumen", "directiva", "cursos", "comunicados", "actas"],
  "Sec. Finanzas": ["resumen", "pagos", "cursos"],
  "Sec. Actas": ["resumen", "actas"],
  "Vocal 1": ["resumen", "inventario", "accesos"],
  "Vocal 2": ["resumen", "comunicados", "cursos"],
  Voluntario: ["accesos"],
  Pasante: ["horas", "accesos"],
  Socio: [],
};

export type Miembro = { id: string; nombre: string; correo: string; carrera: "MEC" | "ELM" | "MTR" | "ATZ" | "—"; cargo: Cargo; desde: string };
export type Acceso = { id: string; persona: string; motivo: string; entrada: number; salida?: number; registro: string };
export type Turno = { id: string; persona: string; fecha: string; horas: number; tarea: string };
export type Curso = { id: string; tipo: "Curso" | "Seminario" | "Taller"; titulo: string; fecha: string; cupos: number; inscritos: number; precio: number; estado: "Borrador" | "Inscripciones abiertas" | "Finalizado" };
export type Pago = { id: string; persona: string; concepto: string; monto: number; fecha: string; estado: "Pendiente" | "Aprobado" | "Rechazado" };
export type Equipo = { id: string; nombre: string; tipo: string; estado: "Disponible" | "En uso" | "Mantenimiento"; reservas: { id: string; persona: string; dia: string; hora: string }[] };
export type Aviso = { id: string; titulo: string; texto: string; fecha: string; publicado: boolean };
export type Acta = { id: string; fecha: string; tema: string; asistentes: number; acuerdos: string };
export type Actividad = { t: number; quien: string; que: string };

export type Datos = {
  miembros: Miembro[]; accesos: Acceso[]; turnos: Turno[]; cursos: Curso[]; pagos: Pago[];
  equipos: Equipo[]; avisos: Aviso[]; actas: Acta[]; actividad: Actividad[];
};

const hoy = new Date();
const dia = (d: number) => { const x = new Date(hoy); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); };
const hora = (h: number, m = 0) => { const x = new Date(hoy); x.setHours(h, m, 0, 0); return x.getTime(); };
let n = 0; export const id = () => `${Date.now().toString(36)}${(n++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

const D = (nid: string, nombre: string, cargo: Cargo, carrera: Miembro["carrera"] = "—"): Miembro =>
  ({ id: nid, nombre, correo: "por registrar", carrera, cargo, desde: "2027-01-01" });

export function datosIniciales(): Datos {
  void dia; void hora;
  return {
    miembros: [
      D("m1", "Daniel Valle Julian", "Presidente", "MTR"),
      D("m2", "José Fernando Carvajal Zambrana", "Vicepresidente"),
      D("m3", "Eva Luna Gutiérrez", "Sec. General"),
      D("m4", "Alex Tito Condori Calle", "Sec. Finanzas"),
      D("m5", "Brian Andrade", "Sec. Actas"),
      D("m6", "Isabel Gerónima Mujica Yujra", "Vocal 1"),
      D("m7", "Fabricio Álvarez", "Vocal 2"),
    ],
    accesos: [], turnos: [], cursos: [], pagos: [], equipos: [], avisos: [],
    actas: [
      { id: "ac1", fecha: "2026-12-11", tema: "Elección de la Mesa Directiva 2027", asistentes: 0,
        acuerdos: "Presidente: Daniel Valle Julian (9 votos frente a 5). Vicepresidente: José Fernando Carvajal Zambrana (9 frente a 6). Secretaria General: Eva Luna Gutiérrez (11 frente a 5). Secretario de Actas: Brian Andrade (7 votos). Secretario de Finanzas: Alex Tito Condori Calle (único postulante). Vocales: Fabricio Álvarez e Isabel Gerónima Mujica Yujra (únicos postulantes). Visto bueno: Ing. José Antonio Siñani Vilte, Director a.i. del IIME." },
    ],
    actividad: [],
  };
}

export const CLAVE = "sceime-panel-v2";
export function cargar(): Datos {
  try { const s = localStorage.getItem(CLAVE); if (s) return JSON.parse(s) as Datos; } catch {}
  return datosIniciales();
}
export function guardar(d: Datos) { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch {} }
