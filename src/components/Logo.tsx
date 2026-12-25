import { CUARTO, EJE, NODOS_D, ONDAS, PISTAS_D, TEXTO, VB, engranaje } from "@/lib/logo-limpio";

export { EJE };
const GEAR_D = engranaje();

/** Engranaje completo de 8 dientes, geometría exacta. */
export function EngranajeCompleto({ fill }: { fill: string }) {
  return <path d={GEAR_D} fillRule="evenodd" style={{ fill, stroke: fill }} strokeWidth="5" strokeLinejoin="round" />;
}

/** Circuitos con pulsos de luz que viajan desde el engranaje hasta cada nodo. */
export function Circuitos({ color, brillo = false, id = "c" }: { color: string; brillo?: boolean; id?: string }) {
  return (
    <g>
      <path d={PISTAS_D} fill="none" style={{ stroke: color }} strokeWidth="8" />
      <path d={NODOS_D} fill="none" style={{ stroke: color }} strokeWidth="6.5" strokeLinejoin="round" />
      {brillo && (
        <g filter={`url(#${id}-halo)`}>
          <defs>
            <filter id={`${id}-halo`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {PISTAS_D.split(" M").map((d, i) => (
            <path key={i} d={i ? `M${d}` : d} pathLength={100} fill="none" stroke="#E6F4FF" strokeWidth="6" strokeLinecap="round"
              className="pulso" style={{ animationDelay: `${(i * 0.37) % 2.2}s` }} />
          ))}
          <path d={NODOS_D} fill="none" stroke="#BFE3FF" strokeWidth="5" className="nodo-luz" />
        </g>
      )}
    </g>
  );
}

/** Logo oficial redibujado. `claro` = para fondo oscuro. `giro` = el engranaje gira con --giro. `brillo` = circuitos con luz. */
export default function Logo({ claro = false, sinTexto = false, giro = false, brillo = false, id = "logo", className = "", ancho, alto }:
  { claro?: boolean; sinTexto?: boolean; giro?: boolean; brillo?: boolean; id?: string; className?: string; ancho?: number; alto?: number }) {
  const gear = claro ? "#F5F1E8" : "#0F1629";
  const circ = claro ? "#3291C4" : "#0F1629";
  const txt = claro ? "#F5F1E8" : "#050505";
  return (
    <svg id={id} viewBox={sinTexto ? "0 0 675 420" : VB} width={ancho} height={alto} className={className} role="img" aria-label="Logo de la Sociedad Científica MEC · ELM · MTR · ATZ UMSA">
      <defs><clipPath id={`${id}-cuarto`}><rect x={CUARTO.x} y={CUARTO.y} width={CUARTO.w} height={CUARTO.h} /></clipPath></defs>
      {ONDAS.map((o) => <path key={o.id} d={o.d} fill={o.fill} stroke={o.fill} strokeWidth="4" strokeLinejoin="round" />)}
      <Circuitos color={circ} brillo={brillo} id={id} />
      <g clipPath={`url(#${id}-cuarto)`}>
        <g style={giro ? { transformBox: "view-box", transformOrigin: `${EJE.x}px ${EJE.y}px`, transform: "rotate(var(--giro, 0deg))" } : undefined}>
          <EngranajeCompleto fill={gear} />
        </g>
      </g>
      {!sinTexto && <Texto fill={txt} />}
    </svg>
  );
}

export function Texto({ fill }: { fill: string }) {
  return (
    <g style={{ fill }} fontFamily="'Josefin Sans', sans-serif" fontWeight="700">
      {TEXTO.map((l) => <text key={l.t} x={l.x0} y={l.y} fontSize={l.fs} textLength={l.x1 - l.x0} lengthAdjust="spacingAndGlyphs">{l.t}</text>)}
    </g>
  );
}
