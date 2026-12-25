"use client";
import { useEffect, useState } from "react";

/** Botón para cambiar entre fondo oscuro y fondo claro. Se recuerda en este navegador. */
export default function Tema({ claro: enCrema = false }: { claro?: boolean }) {
  const [tema, setTema] = useState<"oscuro" | "claro">("oscuro");
  useEffect(() => { setTema(document.documentElement.dataset.tema === "claro" ? "claro" : "oscuro"); }, []);
  function cambiar() {
    const nuevo = tema === "claro" ? "oscuro" : "claro";
    setTema(nuevo);
    const html = document.documentElement;
    html.classList.add("cambiando-tema");
    if (nuevo === "claro") html.dataset.tema = "claro"; else delete html.dataset.tema;
    try { localStorage.setItem("sceime-tema", nuevo); } catch {}
    setTimeout(() => html.classList.remove("cambiando-tema"), 500);
  }
  const claro = tema === "claro";
  return (
    <button onClick={cambiar} aria-label={claro ? "Cambiar a fondo oscuro" : "Cambiar a fondo claro"} title={claro ? "Fondo oscuro" : "Fondo claro"}
      className={`relative flex h-9 w-16 shrink-0 items-center rounded-full border p-1 transition-colors ${enCrema ? "border-carbon/15 bg-carbon/5" : "border-white/15 bg-white/5"}`}>
      <span className={`absolute flex h-7 w-7 items-center justify-center rounded-full shadow transition-transform duration-500 [transition-timing-function:cubic-bezier(.6,-0.3,.3,1.4)] ${claro ? "translate-x-7 bg-oro" : "translate-x-0 bg-lavanda"}`}>
        {claro ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#080D20"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></svg>
        )}
      </span>
    </button>
  );
}
