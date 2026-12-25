import { gearPath } from "@/lib/gear";

/** Dibujos de línea para las tarjetas de carrera. */
export default function Icono({ tipo, color, className = "", grosor = 3 }: { tipo: string; color: string; className?: string; grosor?: number }) {
  const s = { fill: "none", stroke: color, strokeWidth: grosor, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden="true">
      {tipo === "engranaje" && (<g className="origin-center [animation:giro_14s_linear_infinite]"><path d={gearPath(12, 38, 10)} {...s} /><circle r="14" {...s} /></g>)}
      {tipo === "rayo" && (<g><circle r="44" {...s} opacity=".35" /><path d="M8 -40 -18 6 2 6 -8 40 20 -8 0 -8 Z" {...s} /></g>)}
      {tipo === "chip" && (<g><rect x="-26" y="-26" width="52" height="52" rx="6" {...s} /><rect x="-11" y="-11" width="22" height="22" {...s} />{[-14, 0, 14].map((v) => (<g key={v}><path d={`M${v} -26V-42M${v} 26V42M-26 ${v}H-42M26 ${v}H42`} {...s} /></g>))}</g>)}
      {tipo === "rueda" && (<g className="origin-center [animation:giro_9s_linear_infinite]"><circle r="42" {...s} /><circle r="12" {...s} />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 -12V-42" transform={`rotate(${a})`} {...s} />)}</g>)}
    </svg>
  );
}
