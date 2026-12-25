import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";

const ARCS = ["arc-g1", "arc-g2", "arc-g3", "arc-b1", "arc-b2", "arc-b3"] as const;
export const EJE = { x: 342, y: 414 }; // centro del engranaje en el viewBox del logo

/** Engranaje completo de 8 dientes: el cuarto del logo repetido cada 90°. */
export function EngranajeCompleto({ fill }: { fill: string }) {
  return <>{[0, 90, 180, 270].map((a) => <path key={a} d={LOGO_PARTS.gear.d} style={{ fill, stroke: fill }} strokeWidth="9" strokeLinejoin="round" fillRule="evenodd" transform={`rotate(${a} ${EJE.x} ${EJE.y})`} />)}</>;
}

/** Logo oficial por piezas. `claro` = versión para fondo oscuro. `giro` = el engranaje gira dentro de su cuarto con la variable --giro. */
export default function Logo({ claro = false, sinTexto = false, giro = false, id, className = "" }: { claro?: boolean; sinTexto?: boolean; giro?: boolean; id?: string; className?: string }) {
  const p = LOGO_PARTS;
  const gearFill = claro ? "#F5F1E8" : p.gear.fill;
  const clip = `${id ?? "logo"}-cuarto`;
  return (
    <svg id={id} viewBox={sinTexto ? "0 0 675 420" : LOGO_VIEWBOX} className={className} role="img" aria-label="Logo de la Sociedad Científica MEC · ELM · MTR · ATZ UMSA">
      {ARCS.map((k) => <path key={k} d={p[k].d} fill={p[k].fill} fillRule="evenodd" />)}
      {giro ? (
        <>
          <clipPath id={clip}><rect x={EJE.x - 1} y="0" width="400" height={EJE.y + 1} /></clipPath>
          <g clipPath={`url(#${clip})`}>
            <g style={{ transformBox: "view-box", transformOrigin: `${EJE.x}px ${EJE.y}px`, transform: "rotate(var(--giro, 0deg))" }}><EngranajeCompleto fill={gearFill} /></g>
          </g>
        </>
      ) : <path d={p.gear.d} fill={gearFill} fillRule="evenodd" />}
      <path d={p.circuits.d} fill={claro ? "#3291C4" : p.circuits.fill} fillRule="evenodd" />
      {!sinTexto && <path d={p.text.d} fill={claro ? "#F5F1E8" : p.text.fill} fillRule="evenodd" />}
    </svg>
  );
}
