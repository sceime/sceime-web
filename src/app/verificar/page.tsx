import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Verificar certificado", description: "Verifica la autenticidad de un certificado emitido por la SCEIME." };

export default function Verificar() {
  return (
    <>
      <PageHead titulo="Verifica un" acento="certificado" kicker="Certificados QR" color="#5FD3B0" texto="Escribe el código del certificado o escanea su QR." />
      <form className="mx-auto flex max-w-xl gap-2 px-4" action="/verificar">
        <label htmlFor="codigo" className="sr-only">Código del certificado</label>
        <input id="codigo" name="codigo" placeholder="Ej.: SCEIME-2027-0001" className="flex-1 rounded-md border border-borde bg-panel px-4 py-3 text-base" />
        <button className="rounded-full bg-celeste px-6 font-semibold text-white" type="submit">Verificar</button>
      </form>
      <p className="mx-auto mt-4 max-w-xl px-4 text-sm text-gris">La verificación se activa cuando la sociedad emita sus primeros certificados.</p>
    </>
  );
}
