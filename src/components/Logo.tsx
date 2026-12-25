import { LOGO_PARTS, LOGO_VIEWBOX } from "@/lib/logo-paths";

const ARCS = ["arc-g1", "arc-g2", "arc-g3", "arc-b1", "arc-b2", "arc-b3"] as const;

/** Logo oficial por piezas. `claro` = versión para fondo oscuro (texto blanco). */
export default function Logo({ claro = false, sinTexto = false, className = "" }: { claro?: boolean; sinTexto?: boolean; className?: string }) {
  const p = LOGO_PARTS;
  return (
    <svg viewBox={sinTexto ? "0 0 675 420" : LOGO_VIEWBOX} className={className} role="img" aria-label="Logo de la Sociedad Científica MEC · ELM · MTR · ATZ UMSA">
      {ARCS.map((k) => <path key={k} d={p[k].d} fill={p[k].fill} fillRule="evenodd" />)}
      <path d={p.gear.d} fill={claro ? "#E8EEF6" : p.gear.fill} fillRule="evenodd" />
      <path d={p.circuits.d} fill={claro ? "#3291C4" : p.circuits.fill} fillRule="evenodd" />
      {!sinTexto && <path d={p.text.d} fill={claro ? "#E8EEF6" : p.text.fill} fillRule="evenodd" />}
    </svg>
  );
}
