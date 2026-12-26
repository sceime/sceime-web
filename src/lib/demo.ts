// Datos INVENTADOS para la demostración del panel (PRUEBA). Nada de esto es real ni toca la base de datos.
// Todo se guarda solo en el navegador de quien lo prueba.

export type Cargo =
  | "Presidente" | "Vicepresidente" | "Sec. General" | "Sec. Finanzas" | "Sec. Actas"
  | "Vocal 1" | "Vocal 2" | "Socio";

export const CARGOS: Cargo[] = ["Presidente", "Vicepresidente", "Sec. General", "Sec. Finanzas", "Sec. Actas", "Vocal 1", "Vocal 2", "Socio"];

export type Modulo = "resumen" | "directiva" | "accesos" | "horas" | "cursos" | "pagos" | "inventario" | "comunicados" | "actas";

export const MODULOS: { id: Modulo; nombre: string; icono: string; color: string }[] = [
  { id: "resumen", nombre: "Resumen", icono: "◎", color: "#3291C4" },
  { id: "directiva", nombre: "Directiva y cargos", icono: "♛", color: "#E84848" },
  { id: "accesos", nombre: "Ingreso al aula", icono: "⇄", color: "#6CB33F" },
  { id: "horas", nombre: "Banco de horas", icono: "◷", color: "#F2A91E" },
  { id: "cursos", nombre: "Cursos y seminarios", icono: "▤", color: "#8AA0F0" },
  { id: "pagos", nombre: "Pagos", icono: "$", color: "#1C8463" },
  { id: "inventario", nombre: "Inventario y reservas", icono: "⚙", color: "#D2452B" },
  { id: "comunicados", nombre: "Comunicados", icono: "✎", color: "#2B8FD0" },
  { id: "actas", nombre: "Reuniones y actas", icono: "☰", color: "#A86F0A" },
];

/** Qué módulos ve cada cargo. Los socios hacen los turnos del aula y suman horas. */
export const PERMISOS: Record<Cargo, Modulo[]> = {
  Presidente: ["resumen", "directiva", "accesos", "horas", "cursos", "pagos", "inventario", "comunicados", "actas"],
  Vicepresidente: ["resumen", "accesos", "horas", "cursos", "pagos", "inventario", "comunicados", "actas"],
  "Sec. General": ["resumen", "directiva", "cursos", "comunicados", "actas"],
  "Sec. Finanzas": ["resumen", "pagos", "cursos"],
  "Sec. Actas": ["resumen", "actas"],
  "Vocal 1": ["resumen", "inventario", "accesos"],
  "Vocal 2": ["resumen", "comunicados", "cursos"],
  Socio: ["accesos", "horas"],
};

export type Miembro = { id: string; nombre: string; correo: string; carrera: "MEC" | "ELM" | "MTR" | "ATZ"; cargo: Cargo; desde: string; fundador?: boolean; webmaster?: boolean };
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

export function datosIniciales(): Datos {
  return {
    miembros: [
      { id: "m1", nombre: "Daniel Valle Julian", correo: "presidente@prueba.sceime", carrera: "MTR", cargo: "Presidente", desde: "2027-01-01", fundador: true, webmaster: true },
      { id: "m2", nombre: "Lucía Mamani (prueba)", correo: "lucia@prueba.sceime", carrera: "MEC", cargo: "Vicepresidente", desde: "2027-01-01", fundador: true },
      { id: "m3", nombre: "Jorge Quispe (prueba)", correo: "jorge@prueba.sceime", carrera: "ELM", cargo: "Sec. General", desde: "2027-01-01", fundador: true },
      { id: "m4", nombre: "Andrea Choque (prueba)", correo: "andrea@prueba.sceime", carrera: "MEC", cargo: "Sec. Finanzas", desde: "2027-01-01", fundador: true },
      { id: "m5", nombre: "Marco Limachi (prueba)", correo: "marco@prueba.sceime", carrera: "ATZ", cargo: "Sec. Actas", desde: "2027-01-01", fundador: true },
      { id: "m6", nombre: "Sofía Apaza (prueba)", correo: "sofia@prueba.sceime", carrera: "MTR", cargo: "Vocal 1", desde: "2027-01-01", fundador: true },
      { id: "m7", nombre: "Diego Condori (prueba)", correo: "diego@prueba.sceime", carrera: "ELM", cargo: "Vocal 2", desde: "2027-01-01", fundador: true },
      { id: "m8", nombre: "Valeria Huanca (prueba)", correo: "valeria@prueba.sceime", carrera: "MEC", cargo: "Socio", desde: "2027-01-15" },
      { id: "m9", nombre: "Rodrigo Flores (prueba)", correo: "rodrigo@prueba.sceime", carrera: "MTR", cargo: "Socio", desde: "2027-01-15" },
      { id: "m10", nombre: "Camila Ticona (prueba)", correo: "camila@prueba.sceime", carrera: "ATZ", cargo: "Socio", desde: "2027-02-01" },
      { id: "m11", nombre: "Bruno Laura (prueba)", correo: "bruno@prueba.sceime", carrera: "ELM", cargo: "Socio", desde: "2027-02-01" },
      { id: "m12", nombre: "Ana Poma (prueba)", correo: "ana@prueba.sceime", carrera: "MEC", cargo: "Socio", desde: "2027-02-10" },
    ],
    accesos: [
      { id: "a1", persona: "Kevin Rojas (visitante)", motivo: "Usar impresora 3D", entrada: hora(8, 30), salida: hora(10, 5), registro: "Valeria Huanca (prueba)" },
      { id: "a2", persona: "Ana Poma (prueba)", motivo: "Proyecto de robótica", entrada: hora(9, 10), salida: hora(12, 0), registro: "Valeria Huanca (prueba)" },
      { id: "a3", persona: "Luis Gutiérrez (visitante)", motivo: "Consulta de taller", entrada: hora(11, 15), registro: "Rodrigo Flores (prueba)" },
    ],
    turnos: [
      { id: "t1", persona: "Valeria Huanca (prueba)", fecha: dia(-6), horas: 4, tarea: "Registro de accesos" },
      { id: "t2", persona: "Valeria Huanca (prueba)", fecha: dia(-3), horas: 3, tarea: "Orden del taller" },
      { id: "t3", persona: "Rodrigo Flores (prueba)", fecha: dia(-5), horas: 5, tarea: "Apoyo en curso de soldadura" },
      { id: "t4", persona: "Camila Ticona (prueba)", fecha: dia(-4), horas: 6, tarea: "Mantenimiento de impresoras" },
      { id: "t5", persona: "Camila Ticona (prueba)", fecha: dia(-1), horas: 4, tarea: "Inventario de componentes" },
      { id: "t6", persona: "Bruno Laura (prueba)", fecha: dia(-2), horas: 3, tarea: "Página web y redes" },
    ],
    cursos: [
      { id: "c1", tipo: "Curso", titulo: "Fusion 360 desde cero (prueba)", fecha: dia(12), cupos: 30, inscritos: 22, precio: 50, estado: "Inscripciones abiertas" },
      { id: "c2", tipo: "Taller", titulo: "Soldadura MIG básica (prueba)", fecha: dia(20), cupos: 15, inscritos: 15, precio: 80, estado: "Inscripciones abiertas" },
      { id: "c3", tipo: "Seminario", titulo: "Robótica móvil con ESP32 (prueba)", fecha: dia(30), cupos: 80, inscritos: 41, precio: 0, estado: "Inscripciones abiertas" },
      { id: "c4", tipo: "Curso", titulo: "Mantenimiento de motores (prueba)", fecha: dia(-15), cupos: 25, inscritos: 25, precio: 60, estado: "Finalizado" },
      { id: "c5", tipo: "Seminario", titulo: "Gemelos digitales en la industria (prueba)", fecha: dia(45), cupos: 100, inscritos: 0, precio: 0, estado: "Borrador" },
    ],
    pagos: [
      { id: "p1", persona: "Ana Poma (prueba)", concepto: "Fusion 360 desde cero", monto: 50, fecha: dia(-1), estado: "Pendiente" },
      { id: "p2", persona: "Kevin Rojas (prueba)", concepto: "Soldadura MIG básica", monto: 80, fecha: dia(-1), estado: "Pendiente" },
      { id: "p3", persona: "Paola Vargas (prueba)", concepto: "Cuota de socio 2027", monto: 20, fecha: dia(-2), estado: "Pendiente" },
      { id: "p4", persona: "Luis Gutiérrez (prueba)", concepto: "Fusion 360 desde cero", monto: 50, fecha: dia(-3), estado: "Aprobado" },
      { id: "p5", persona: "Mateo Cruz (prueba)", concepto: "Diseño STL: engranaje helicoidal", monto: 15, fecha: dia(-4), estado: "Aprobado" },
      { id: "p6", persona: "Pedro Alanoca (prueba)", concepto: "Soldadura MIG básica", monto: 40, fecha: dia(-5), estado: "Rechazado" },
    ],
    equipos: [
      { id: "e1", nombre: "Impresora 3D Ender 3 (prueba)", tipo: "Impresión 3D", estado: "Disponible", reservas: [{ id: "r1", persona: "Ana Poma (prueba)", dia: dia(1), hora: "10:00" }] },
      { id: "e2", nombre: "Impresora 3D Prusa (prueba)", tipo: "Impresión 3D", estado: "En uso", reservas: [] },
      { id: "e3", nombre: "Kit Arduino x10 (prueba)", tipo: "Electrónica", estado: "Disponible", reservas: [] },
      { id: "e4", nombre: "Osciloscopio digital (prueba)", tipo: "Medición", estado: "Mantenimiento", reservas: [] },
      { id: "e5", nombre: "Sala de reuniones IIME (prueba)", tipo: "Espacio", estado: "Disponible", reservas: [{ id: "r2", persona: "Directiva", dia: dia(2), hora: "18:00" }] },
    ],
    avisos: [
      { id: "v1", titulo: "Inscripciones abiertas: Fusion 360 (prueba)", texto: "Cupos limitados. Inscríbete con el formulario.", fecha: dia(-2), publicado: true },
      { id: "v2", titulo: "Convocatoria a socios 2027 (prueba)", texto: "Buscamos socios para los turnos del aula.", fecha: dia(0), publicado: false },
    ],
    actas: [
      { id: "ac1", fecha: dia(-7), tema: "Plan de trabajo 2027 (prueba)", asistentes: 9, acuerdos: "Aprobar calendario de cursos y la compra de filamento." },
      { id: "ac2", fecha: dia(-1), tema: "Organización del seminario de robótica (prueba)", asistentes: 7, acuerdos: "Vocal 2 publica la convocatoria; Finanzas abre el formulario de pago." },
    ],
    actividad: [
      { t: hora(11, 15), quien: "Rodrigo Flores (prueba)", que: "registró la entrada de Luis Gutiérrez" },
      { t: hora(9, 10), quien: "Valeria Huanca (prueba)", que: "registró la entrada de Ana Poma" },
      { t: hora(8, 0), quien: "Andrea Choque (prueba)", que: "aprobó el pago de Luis Gutiérrez" },
    ],
  };
}

export const CLAVE = "sceime-demo-v2";
export function cargar(): Datos {
  try { const s = localStorage.getItem(CLAVE); if (s) return JSON.parse(s) as Datos; } catch {}
  return datosIniciales();
}
export function guardar(d: Datos) { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch {} }
