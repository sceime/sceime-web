// Todo el contenido editable de la página vive aquí.
// Para cambiar un texto, un curso o un producto, edita este archivo y guarda: la página se actualiza sola.
// Lo marcado con `ejemplo: true` es contenido de muestra: reemplázalo por el real antes de difundir la página.
// Fuente de los datos reales: "Memoria de actividades 2025–2026" (Canva de la SCEIME).

export const WEB_CARRERA_URL = "https://ingenieriamecanica.umsa.bo";

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sceime.netlify.app",
  sigla: "SCEIME",
  nombre: "Sociedad Científica de Estudiantes de Ingeniería Mecánica y Electromecánica",
  carreras: "MEC · ELM · MTR · ATZ",
  universidad: "Universidad Mayor de San Andrés",
  sede: "IIME · Campus Universitario de Cota Cota, La Paz",
  fundacion: "19 de abril de 2013",
  descripcion:
    "Desde 2013 reunimos a estudiantes de ingeniería de la UMSA para investigar, fabricar, competir y divulgar ciencia, con el acompañamiento de docentes asesores del IIME.",
  correo: "sceime.umsa@gmail.com",
  redes: [{ nombre: "TikTok", url: "https://www.tiktok.com/@sociedad_cientifica_mec", usuario: "@sociedad_cientifica_mec" }],
};

// Carrera a la que pertenece la SCEIME (datos de su página oficial)
export const CARRERA_MADRE = {
  nombre: "Ingeniería Mecánica y Electromecánica",
  web: WEB_CARRERA_URL,
  cifras: [{ n: "3K+", t: "estudiantes" }, { n: "4", t: "carreras" }, { n: "100+", t: "docentes" }],
  texto: "La SCEIME nace dentro de la carrera de Ingeniería Mecánica y Electromecánica de la UMSA, que hoy forma ingenieros mecánicos, electromecánicos, mecatrónicos y automotrices en el Campus de Cota Cota, con laboratorios, talleres y vinculación con la industria.",
};

export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/trayectoria", label: "Trayectoria" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/cursos", label: "Cursos" },
  { href: "/tienda", label: "Tienda" },
  { href: "/comunicados", label: "Comunicados" },
  { href: "/nosotros", label: "Nosotros" },
];

export const CARRERAS = [
  { sigla: "MEC", nombre: "Ingeniería Mecánica", frase: ["Diseña y", "fabrica", "piezas reales"], modo: "Diseño · Manufactura", color: "#2B8FD0", fondo: "#2B3A2F", icono: "engranaje", letra: "mecanica" },
  { sigla: "ELM", nombre: "Ingeniería Electromecánica", frase: ["Mueve el mundo con", "energía", ""], modo: "Motores · Potencia", color: "#F2A91E", fondo: "#C82830", icono: "rayo", letra: "electromecanica" },
  { sigla: "MTR", nombre: "Ingeniería Mecatrónica", frase: ["Programa", "robots", "que piensan"], modo: "Control · Robótica", color: "#D2452B", fondo: "#18181B", icono: "chip", letra: "mecatronica" },
  { sigla: "ATZ", nombre: "Ingeniería Automotriz", frase: ["Lleva la", "ingeniería", "sobre ruedas"], modo: "Vehículos · Motores", color: "#6CB33F", fondo: "#6B4F3A", icono: "rueda", letra: "automotriz" },
] as const;

export const PILARES = [
  { titulo: "Investigación", texto: "Proyectos aplicados que llegan a ferias y concursos internacionales." },
  { titulo: "Formación", texto: "Cursos, talleres y seminarios con certificado de carga horaria." },
  { titulo: "Competencias", texto: "Robótica, cohetería e innovación, dentro y fuera de Bolivia." },
  { titulo: "Divulgación", texto: "Ferias y exposiciones para acercar la ingeniería al público." },
  { titulo: "Comunidad", texto: "Red con otras sociedades científicas y ramas IEEE de la UMSA." },
];

export const CIFRAS = [
  { n: 6, t: "competencias nacionales e internacionales" },
  { n: 3, t: "podios y reconocimientos" },
  { n: 3, t: "ferias y exposiciones" },
  { n: 3, t: "investigaciones aplicadas" },
  { n: 4, t: "seminarios internacionales" },
];

export const DESTACADOS = [
  { sello: "1 ORO · 2 BRONCES", titulo: "Infomatrix Sudamérica 2026", texto: "Miembros premiados en la etapa nacional, con tres proyectos de investigación.", tono: "acero" },
  { sello: "2 AÑOS EN EL PODIO", titulo: "Rally Latinoamericano de Innovación", texto: "2.º lugar en 2025 y ganadores de la sede UMSA en 2026, en innovación e impacto social.", tono: "petroleo" },
  { sello: "AMBASSADOR", titulo: "HR FEST 2026", texto: "Nombramiento oficial como Student Branch Ambassador de la conferencia internacional de robótica humanoide.", tono: "acero" },
];

export type Hito = { fecha: string; eje: string; titulo: string; lugar: string; texto: string; sello?: string; foto?: string };
export const HITOS: Hito[] = [
  { fecha: "May 2025", eje: "Comunidad", titulo: "Encuentro de Sociedades Científicas", lugar: "Parque de Pura Pura, La Paz", texto: "45 participantes de sociedades científicas y ramas IEEE de la UMSA.", foto: "encuentro sociedades 2025" },
  { fecha: "May 2025", eje: "Competencias", titulo: "Global Hackathon Bolivia y Robopalooza 2025", lugar: "La Paz", texto: "Reto «Isotopes for Society» y un robot de telepresencia operado de forma remota desde La Paz.", foto: "global hackathon 2025" },
  { fecha: "Jun 2025", eje: "Divulgación", titulo: "Feria de Ciencias La Paz", lugar: "Centro Boliviano Americano", texto: "Stand con los proyectos de la gestión.", foto: "feria de ciencias 2025" },
  { fecha: "Sep 2025", eje: "Formación", titulo: "Curso de soldadura para socios", lugar: "Taller del IIME", texto: "Formación práctica con equipo de protección y supervisión técnica.", foto: "curso soldadura 1" },
  { fecha: "Oct 2025", eje: "Competencias", titulo: "Rally Latinoamericano de Innovación 2025", lugar: "Sede UMSA", texto: "Equipo «Los Espectrales», junto a SOCEIQAAP.", sello: "2.º LUGAR", foto: "rally 2025 equipo" },
  { fecha: "Oct 2025", eje: "Divulgación", titulo: "FEXIING", lugar: "Plaza del Bicentenario", texto: "Feria coorganizada con IEEE Student Branch UMSA, SCEIE y SOCEIQAAP.", foto: "fexiing 2025" },
  { fecha: "Nov 2025", eje: "Divulgación", titulo: "ExpoUMSA 2025", lugar: "Hotel Real Plaza, La Paz", texto: "Stand IIME–SCEIME con prototipos, entre ellos un robot que fue a Egipto.", foto: "expoumsa 2025 stand" },
  { fecha: "Mar 2026", eje: "Competencias", titulo: "Infomatrix Sudamérica – Bolivia 2026", lugar: "Universidad Católica Boliviana", texto: "Tres proyectos presentados en el XX Concurso Iberoamericano.", sello: "1 ORO · 2 BRONCES", foto: "infomatrix 2026 premios" },
  { fecha: "2026", eje: "Formación", titulo: "Curso de robótica para niños", lugar: "IIME", texto: "Electrónica, programación y construcción de robots para niñas y niños.", foto: "robotica para ninos" },
  { fecha: "Ago 2026", eje: "Competencias", titulo: "BARC 2026", lugar: "La Paz y Sucre", texto: "Bolivian Aerospace Rocketry Challenge: diseñar, construir y lanzar un cohete propio.", foto: "barc 2026" },
  { fecha: "Ago 2026", eje: "Comunidad", titulo: "Bienvenida a nuevos miembros", lugar: "IIME", texto: "Presentación de la directiva, nuevos proyectos y lanzamiento de cohetes de agua.", foto: "bienvenida nuevos miembros" },
  { fecha: "Oct 2026", eje: "Competencias", titulo: "Rally Latinoamericano de Innovación 2026", lugar: "Sede UMSA", texto: "Equipo Altiplano 360: bioplástico PHA a partir de aceite de cocina usado.", sello: "GANADORES" },
  { fecha: "Oct 2026", eje: "Formación", titulo: "MecaFest 2026 · Ciencia & Robótica", lugar: "Virtual", texto: "Cuatro seminarios con expositores de Bolivia y Colombia, junto a Nova Forge y con respaldo de IEEE." },
  { fecha: "2026", eje: "Internacional", titulo: "HR FEST 2026", lugar: "Conferencia internacional", texto: "La SCEIME, Student Branch Ambassador.", sello: "AMBASSADOR", foto: "hr fest equipo 1" },
];

export const INVESTIGACIONES = [
  { titulo: "Materiales conductores poliméricos para sensores flexibles", texto: "Compuesto laminar de PVA y grafito, sin sala blanca. Sensor de flexión aplicado a un guante, con modelo polinómico de correlación superior al 90 %.", dato: "> 90 % correlación" },
  { titulo: "Robot bípedo con ruedas a partir de componentes reutilizados", texto: "Robot de 80 cm y 6 GDL con motores hub de hoverboard, validado por elementos finitos.", dato: "FS mín. 2,15" },
  { titulo: "Robot flexible tipo enredadera para ambientes confinados", texto: "Arquitectura híbrida rígido–blanda con tentáculo neumático en espiral logarítmica para ductos y estructuras colapsadas.", dato: "Rígido + blando" },
];
export const AUTORES_INFOMATRIX = "A. Sánchez Guachalla, C. Astilla Cruz y D. Valle Julián";

export const SEMINARIOS = [
  { dia: "27 OCT", titulo: "Tecnologías de posicionamiento para robots móviles", ponente: "Univ. Yahuar Gerardo Angles Quispe · UMSA" },
  { dia: "28 OCT", titulo: "Procesamiento de imágenes y visión artificial aplicada a sistemas robóticos", ponente: "Ing. Diana Karolina Costas Saavedra · UMSA" },
  { dia: "29 OCT", titulo: "Visión artificial aplicada a la robótica y gemelos digitales", ponente: "Ing. Daniel Robayo Rodríguez · P. U. Javeriana, Colombia" },
  { dia: "30 OCT", titulo: "Mecanismo de un robot esférico tipo BB-8", ponente: "Ing. José Robayo · P. U. Javeriana, Colombia" },
];

// Fotos reales de la memoria 2025–2026 (carpeta public/fotos). El nombre es el del archivo, sin ".webp".
export const foto = (nombre: string) => `/fotos/${encodeURIComponent(nombre)}.webp`;
export const GALERIA = [
  { f: "grupo sceime", alt: "Miembros de la SCEIME reunidos al aire libre" },
  { f: "curso soldadura 2", alt: "Socios practicando soldadura en el taller del IIME" },
  { f: "rally 2025 premiacion", alt: "Premiación del Rally Latinoamericano de Innovación 2025" },
  { f: "infomatrix 2026 stand", alt: "Stand de proyectos en Infomatrix 2026" },
  { f: "convivencia 2025", alt: "Convivencia de sociedades científicas 2025" },
  { f: "telepresencia ieee", alt: "Equipo operando un robot de telepresencia" },
  { f: "barc 2026", alt: "Equipo en el Bolivian Aerospace Rocketry Challenge 2026" },
  { f: "expoumsa 2025 equipo", alt: "Equipo de la SCEIME en ExpoUMSA 2025" },
  { f: "robotica para ninos", alt: "Taller de robótica para niños" },
  { f: "hr fest equipo 2", alt: "Equipo de la SCEIME en HR FEST 2026" },
  { f: "hr fest equipo 1", alt: "Delegación de la SCEIME en HR FEST 2026" },
  { f: "convivencia 2026", alt: "Convivencia de sociedades científicas 2026" },
];

export const ALIADOS = ["IIME UMSA", "IEEE Student Branch UMSA", "IEEE ComSoc UMSA", "SOCEIQAAP", "SCEIE", "Nova Forge", "HR FEST"];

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

export type Comunicado = { id: string; fecha: string; titulo: string; texto: string; ejemplo?: boolean; enlace?: string; imagen?: string };
const WEB_CARRERA = WEB_CARRERA_URL;
export const COMUNICADOS: Comunicado[] = [
  { id: "hrfest-reconocimiento", fecha: "3 de diciembre de 2026", titulo: "Reconocimiento internacional por la contribución a HR FEST 2026", texto: "La SCEIME UMSA recibió un certificado de reconocimiento de la conferencia internacional HR FEST 2026.", enlace: `${WEB_CARRERA}/index.php/2026/12/03/sceime-umsa-recibe-reconocimiento-internacional-por-su-contribucion-a-hrfest-2026/`, imagen: `${WEB_CARRERA}/wp-content/uploads/2026/12/WhatsApp-Image-2026-11-25-at-10.34.31-PM.jpeg` },
  { id: "cumbre-clima", fecha: "19 de noviembre de 2026", titulo: "La SCEIME en la Cumbre Municipal de Jóvenes Líderes por el Clima", texto: "Miembros de la sociedad participaron en la cumbre organizada en La Paz.", enlace: `${WEB_CARRERA}/index.php/2026/11/19/la-sociedad-cientifica-sceime-participa-en-la-cumbre-municipal-de-jovenes-lideres-por-el-clima/`, imagen: `${WEB_CARRERA}/wp-content/uploads/2026/11/grupo.webp` },
  { id: "hr-fest-2026", fecha: "2026", titulo: "La SCEIME, Student Branch Ambassador de HR FEST 2026", texto: "Nombramiento oficial que integra a la sociedad a la red internacional de robótica humanoide, innovación y liderazgo científico." },
  { id: "mecafest-2026", fecha: "Octubre 2026", titulo: "MecaFest 2026 · Ciencia & Robótica", texto: "Ciclo de cuatro seminarios virtuales del 27 al 30 de octubre, con expositores de Bolivia y Colombia y certificado de carga horaria." },
  { id: "rally-2026", fecha: "Octubre 2026", titulo: "Ganadores del Rally Latinoamericano de Innovación 2026", texto: "Equipo Altiplano 360, con la SOCEIQAAP: segundo año consecutivo en el podio." },
];

// Mesa directiva 2027, según el Acta de Elección del 11 de diciembre de 2026 (Asamblea General, visto bueno del Director del IIME)
export const DIRECTIVA = [
  { cargo: "Presidente", nombre: "Daniel Valle Julian" },
  { cargo: "Vicepresidente", nombre: "José Fernando Carvajal Zambrana" },
  { cargo: "Secretaria General", nombre: "Eva Luna Gutiérrez" },
  { cargo: "Secretario de Finanzas", nombre: "Alex Tito Condori Calle" },
  { cargo: "Secretario de Actas", nombre: "Brian Andrade" },
  { cargo: "Vocal 1 · Equipos y espacio", nombre: "Isabel Gerónima Mujica Yujra" },
  { cargo: "Vocal 2 · Difusión y tienda", nombre: "Fabricio Álvarez" },
];
export const DIRECTIVA_FUENTE = "Acta de elección de la Mesa Directiva 2027 · 11 de diciembre de 2026";

export const FORM_SOCIO = ""; // Google Form para hacerse socio
