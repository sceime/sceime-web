// Logo SCEIME redibujado con geometría exacta (no vectorizado): bordes finos y limpios.
// Sistema de coordenadas del logo original: viewBox 0 0 675 590.

export const VB = "0 0 675 590";
export const EJE = { x: 342, y: 414 };          // centro del engranaje
const ONDAS_C = { x: 322, y: 414 };             // centro de las ondas

const pt = (c: { x: number; y: number }, r: number, gdeg: number) => {
  const a = (gdeg * Math.PI) / 180;
  return [c.x + r * Math.cos(a), c.y - r * Math.sin(a)] as const;
};
const f = (n: number) => n.toFixed(2);
function arco(c: { x: number; y: number }, r: number, a0: number, a1: number, paso = 0.75) {
  const out: string[] = []; const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / paso));
  for (let i = 0; i <= n; i++) { const [x, y] = pt(c, r, a0 + ((a1 - a0) * i) / n); out.push(`${f(x)} ${f(y)}`); }
  return out;
}

/** Engranaje completo de 8 dientes con agujero central (evenodd). */
export function engranaje({ dientes = 8, rPunta = 300, rRaiz = 243, rAgujero = 150, mitadPunta = 9.6, mitadRaiz = 13.6 } = {}) {
  const pts: string[] = []; const paso = 360 / dientes;
  for (let k = 0; k < dientes; k++) {
    const c = k * paso;
    pts.push(...arco(EJE, rRaiz, c - paso + mitadRaiz, c - mitadRaiz));
    pts.push(...arco(EJE, rPunta, c - mitadPunta, c + mitadPunta));
  }
  const hueco = arco(EJE, rAgujero, 0, 360, 1);
  return `M${pts.join("L")}Z M${hueco.join("L")}Z`;
}

/** Sector de anillo (una onda). */
function onda(r0: number, r1: number, a0: number, a1: number) {
  const ext = arco(ONDAS_C, r1, a0, a1), int = arco(ONDAS_C, r0, a1, a0);
  return `M${[...ext, ...int].join("L")}Z`;
}
export const ONDAS = [
  { id: "g3", d: onda(90, 113, 137, 180), fill: "#757575" },
  { id: "b3", d: onda(98, 152, 90, 133), fill: "#3291C4" },
  { id: "g2", d: onda(128, 200, 137, 180), fill: "#757575" },
  { id: "b2", d: onda(174, 270, 90, 133), fill: "#105F7D" },
  { id: "g1", d: onda(218, 291, 137, 180), fill: "#636363" },
  { id: "b1", d: onda(293, 394, 90, 133), fill: "#0E4656" },
] as const;

/** Octágono (nodo del circuito). */
export function nodo(cx: number, cy: number, r = 15.5) {
  const p: string[] = [];
  for (let i = 0; i < 8; i++) { const a = ((22.5 + i * 45) * Math.PI) / 180; p.push(`${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`); }
  return `M${p.join("L")}Z`;
}
// Pistas: nacen detrás del engranaje y terminan en un nodo.
export const PISTAS = [
  { d: "M410 205V124L438 96V44", n: [438, 28] },
  { d: "M450 215V178L476 152V93", n: [476, 77] },
  { d: "M520 264H629", n: [646, 264] },
  { d: "M520 302H582", n: [599, 302] },
  { d: "M346 235V345", n: [346, 362] },
  { d: "M379 240V292", n: [379, 309] },
  { d: "M414 250V376", n: [414, 393] },
] as const;
export const PISTAS_D = PISTAS.map((p) => p.d).join(" ");
export const NODOS_D = PISTAS.map((p) => nodo(p.n[0], p.n[1])).join(" ");

/** Recorte del cuarto superior derecho, donde vive el engranaje del logo. */
export const CUARTO = { x: EJE.x, y: 0, w: 400, h: EJE.y };

export const TEXTO = [
  { t: "SOCIEDAD CIENTÍFICA", y: 478, x0: 9, x1: 641, fs: 58 },
  { t: "MEC·ELM·MTR·ATZ", y: 527, x0: 105, x1: 546, fs: 49 },
  { t: "UMSA", y: 581, x0: 254, x1: 405, fs: 55 },
] as const;
