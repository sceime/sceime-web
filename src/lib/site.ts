// Todo el contenido editable de la página vive aquí.
// Para cambiar un texto, un curso o un producto, edita este archivo y guarda: la página se actualiza sola.
// Lo marcado con `ejemplo: true` es contenido de muestra: reemplázalo por el real antes de difundir la página.

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sceime.netlify.app",
  sigla: "SCEIME",
  nombre: "Sociedad Científica de Estudiantes de Ingeniería Mecánica y Electromecánica",
  carreras: "MEC · ELM · MTR · ATZ",
  universidad: "Universidad Mayor de San Andrés",
  sede: "IIME, Facultad de Ingeniería — La Paz, Bolivia",
  descripcion:
    "Sociedad científica estudiantil de Mecánica, Electromecánica, Mecatrónica y Automotriz de la UMSA. Proyectos, competencias, cursos y emprendimientos con las máquinas del instituto.",
  correo: "sceime.umsa@gmail.com",
  redes: [{ nombre: "TikTok", url: "https://www.tiktok.com/@sociedad_cientifica_mec", usuario: "@sociedad_cientifica_mec" }],
};

export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/comunicados", label: "Comunicados" },
  { href: "/cursos", label: "Cursos" },
  { href: "/tienda", label: "Tienda" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
];

export const CARRERAS = [
  { sigla: "MEC", nombre: "Ingeniería Mecánica" },
  { sigla: "ELM", nombre: "Ingeniería Electromecánica" },
  { sigla: "MTR", nombre: "Ingeniería Mecatrónica" },
  { sigla: "ATZ", nombre: "Ingeniería Automotriz" },
];

export const LINEAS = [
  { titulo: "Cohetería y competencias", texto: "Diseñamos, fabricamos y competimos. Participamos en el BARC 2026 (Bolivian Aerospace Rocketry Challenge)." },
  { titulo: "Cursos y talleres", texto: "Formación práctica dictada por estudiantes para estudiantes, presencial y virtual." },
  { titulo: "Proyectos y emprendimientos", texto: "Productos fabricados con las máquinas disponibles para financiar a la sociedad y a sus socios." },
  { titulo: "STEM con colegios", texto: "Llevamos la ingeniería a estudiantes de secundaria." },
];

// Pega aquí el enlace del Google Form de cada curso o producto. Vacío = el botón aparece como "Inscripciones pronto".
export type Curso = { id: string; titulo: string; modalidad: "Presencial" | "Virtual"; fecha: string; precioSocio: number; precioExterno: number; resumen: string; form: string; ejemplo?: boolean };
export const CURSOS: Curso[] = [
  { id: "fusion-360", titulo: "Modelado 3D en Fusion 360", modalidad: "Presencial", fecha: "Por definir", precioSocio: 0, precioExterno: 0, resumen: "Del boceto a la pieza: sólidos, ensambles y planos para fabricar.", form: "", ejemplo: true },
  { id: "cnc-basico", titulo: "Introducción a manufactura CNC", modalidad: "Presencial", fecha: "Por definir", precioSocio: 0, precioExterno: 0, resumen: "Seguridad, código G y primer mecanizado en router.", form: "", ejemplo: true },
  { id: "esp32", titulo: "Electrónica con ESP32", modalidad: "Virtual", fecha: "Por definir", precioSocio: 0, precioExterno: 0, resumen: "Sensores, actuadores y proyectos conectados.", form: "", ejemplo: true },
];

export type Producto = { id: string; nombre: string; precio: number; detalle: string; form: string; ejemplo?: boolean };
export const PRODUCTOS: Producto[] = [
  { id: "polera", nombre: "Polera oficial SCEIME", precio: 0, detalle: "Diseño 2027. Tallas S a XL.", form: "", ejemplo: true },
  { id: "pin", nombre: "Pin metálico", precio: 0, detalle: "Logo 2027.", form: "", ejemplo: true },
  { id: "filamento", nombre: "Filamento PLA por metro", precio: 0, detalle: "Para tus impresiones en el laboratorio.", form: "", ejemplo: true },
];

export type Comunicado = { id: string; fecha: string; titulo: string; texto: string; ejemplo?: boolean };
export const COMUNICADOS: Comunicado[] = [
  { id: "directiva-2027", fecha: "2026-12-25", titulo: "Nueva directiva 2027", texto: "La SCEIME inicia la gestión 2027 con un plan de trabajo enfocado en proyectos, cursos y emprendimiento.", ejemplo: true },
  { id: "pagina-web", fecha: "2026-12-25", titulo: "Lanzamos nuestra página web", texto: "Desde aquí podrás inscribirte a cursos, comprar en la tienda y verificar certificados.", ejemplo: true },
];

export const PROYECTOS = [
  { titulo: "BARC 2026", texto: "Participación en el Bolivian Aerospace Rocketry Challenge, competencia nacional de cohetería (agosto 2026, La Paz y Sucre)." },
];

export const DIRECTIVA = [
  { cargo: "Presidente", nombre: "Daniel Valle Julian" },
  { cargo: "Vicepresidente", nombre: "" },
  { cargo: "Secretario General", nombre: "" },
  { cargo: "Secretario de Finanzas", nombre: "" },
  { cargo: "Secretario de Actas", nombre: "" },
  { cargo: "Vocal 1 · Equipos y espacio", nombre: "" },
  { cargo: "Vocal 2 · Difusión y tienda", nombre: "" },
];

export const FORM_SOCIO = ""; // Google Form para hacerse socio
