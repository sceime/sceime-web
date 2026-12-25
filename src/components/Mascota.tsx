import Logo from "./Logo";

/**
 * Mascota de la SCEIME: robot blanco con pantalla de cara, polera azul con el logo y ruedas.
 * Cada carrera lo muestra con su herramienta. Parpadea, flota y saluda.
 */
export default function Mascota({ herramienta = "llave", color = "#E84848", className = "", idx = 0 }:
  { herramienta?: "llave" | "rayo" | "chip" | "rueda" | "ninguna"; color?: string; className?: string; idx?: number }) {
  const d = `${idx * -0.7}s`;
  return (
    <svg viewBox="0 0 220 260" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`m-cuerpo-${idx}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D5DBE3" /></linearGradient>
        <linearGradient id={`m-polera-${idx}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A86E0" /><stop offset="1" stopColor="#1F5FB8" /></linearGradient>
        <radialGradient id={`m-cara-${idx}`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#3A2A28" /><stop offset="1" stopColor="#120C0C" /></radialGradient>
      </defs>
      {/* sombra */}
      <ellipse cx="110" cy="250" rx="62" ry="7" fill="#000" opacity=".25" className="m-sombra" style={{ animationDelay: d }} />
      <g className="m-flota" style={{ animationDelay: d }}>
        {/* ruedas */}
        <g><circle cx="72" cy="226" r="17" fill="#22252B" /><circle cx="72" cy="226" r="7" fill="#5B606B" /><circle cx="148" cy="226" r="17" fill="#22252B" /><circle cx="148" cy="226" r="7" fill="#5B606B" /></g>
        {/* brazo izquierdo con herramienta */}
        <g className="m-brazo-izq" style={{ transformOrigin: "52px 150px", animationDelay: d }}>
          <rect x="30" y="140" width="26" height="62" rx="13" fill={`url(#m-cuerpo-${idx})`} />
          <circle cx="43" cy="204" r="12" fill="#E9EDF2" />
          <g transform="translate(43 210)">
            {herramienta === "llave" && <g transform="rotate(-30)"><rect x="-4" y="-2" width="8" height="40" rx="3" fill="#9AA3AF" /><path d="M-11 38a11 11 0 1 0 22 0l-5 0v6h-12v-6z" fill="#9AA3AF" /></g>}
            {herramienta === "rayo" && <path d="M4 -4 -12 22h11l-6 22 20-30H6l6-18z" fill={color} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />}
            {herramienta === "chip" && <g transform="rotate(-12)"><rect x="-14" y="2" width="28" height="28" rx="3" fill="#1B1F2A" stroke={color} strokeWidth="2" /><rect x="-6" y="10" width="12" height="12" fill={color} />{[-8, 0, 8].map((v) => <path key={v} d={`M${v} 2v-6M${v} 30v6M-14 ${16 + v / 1.5}h-6M14 ${16 + v / 1.5}h6`} stroke={color} strokeWidth="2" />)}</g>}
            {herramienta === "rueda" && <g className="m-giro" style={{ transformOrigin: "0px 22px" }}><circle cy="22" r="20" fill="none" stroke="#22252B" strokeWidth="7" /><circle cy="22" r="6" fill={color} />{[0, 120, 240].map((a) => <path key={a} d="M0 22V5" transform={`rotate(${a} 0 22)`} stroke={color} strokeWidth="4" />)}</g>}
          </g>
        </g>
        {/* cuerpo con polera */}
        <path d="M58 132q0-14 14-14h76q14 0 14 14v74q0 14-14 14H72q-14 0-14-14z" fill={`url(#m-cuerpo-${idx})`} />
        <path d="M60 136q0-12 12-12h18q20 14 40 0h18q12 0 12 12v58q-50 12-100 0z" fill={`url(#m-polera-${idx})`} />
        <path d="M60 190q50 12 100 0" fill="none" stroke={color} strokeWidth="4" />
        <g transform="translate(88 140)"><Logo claro sinTexto id={`m-logo-${idx}`} ancho={44} alto={28} /></g>
        {/* brazo derecho que saluda */}
        <g className="m-saludo" style={{ transformOrigin: "166px 140px", animationDelay: d }}>
          <rect x="160" y="78" width="26" height="70" rx="13" fill={`url(#m-cuerpo-${idx})`} />
          <g transform="translate(173 72)"><circle r="14" fill="#E9EDF2" /><rect x="-12" y="-22" width="6" height="16" rx="3" fill="#E9EDF2" /><rect x="-4" y="-26" width="6" height="18" rx="3" fill="#E9EDF2" /><rect x="5" y="-22" width="6" height="15" rx="3" fill="#E9EDF2" /></g>
        </g>
        {/* cabeza */}
        <g className="m-cabeza" style={{ transformOrigin: "110px 110px", animationDelay: d }}>
          <path d="M66 34q-6-26 8-30q10 6 10 26z" fill="#E9EDF2" /><path d="M154 34q6-26-8-30q-10 6-10 26z" fill="#E9EDF2" />
          <rect x="52" y="22" width="116" height="96" rx="42" fill={`url(#m-cuerpo-${idx})`} />
          <rect x="64" y="34" width="92" height="72" rx="32" fill={`url(#m-cara-${idx})`} />
          <ellipse cx="88" cy="50" rx="14" ry="6" fill="#fff" opacity=".12" />
          <g style={{ transform: "translate(calc(var(--mx, 0) * 9px), calc(var(--my, 0) * 6px))", transition: "transform .25s ease-out" }}>
          <g className="m-ojos" style={{ transformOrigin: "110px 64px", animationDelay: d }}>
            <path d="M84 68q8-12 16 0M120 68q8-12 16 0" fill="none" stroke="#FF9A3C" strokeWidth="5.5" strokeLinecap="round" />
          </g>
          <path d="M96 82q14 14 28 0" fill="none" stroke="#FF9A3C" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="80" cy="84" r="4" fill="#FF9A3C" opacity=".35" /><circle cx="140" cy="84" r="4" fill="#FF9A3C" opacity=".35" />
          </g>
        </g>
      </g>
    </svg>
  );
}
