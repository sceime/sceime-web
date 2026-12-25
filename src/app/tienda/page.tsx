import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Ejemplo from "@/components/Ejemplo";
import FormButton from "@/components/FormButton";
import { PRODUCTOS } from "@/lib/site";
import { bs } from "@/lib/format";

export const metadata: Metadata = { title: "Tienda", description: "Poleras, pines, filamento y diseños de la SCEIME. Pago por QR." };

const HEX = "M50 4 90 27 90 73 50 96 10 73 10 27Z";

export default function Tienda() {
  return (
    <>
      <PageHead titulo="La" acento="tienda" kicker="Diseños y materiales" color="#E8C178" texto="Paga con QR en el formulario de cada producto. Tu pedido queda confirmado cuando Finanzas verifica el pago." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTOS.map((p) => (
          <article key={p.id} className="flex flex-col rounded-xl border border-borde bg-panel p-6">
            <svg viewBox="0 0 100 100" className="h-14 w-14" aria-hidden="true"><path d={HEX} fill="none" stroke="#3291C4" strokeWidth="7" /></svg>
            <h2 className="mt-3 text-xl font-semibold">{p.nombre}{p.ejemplo && <Ejemplo />}</h2>
            <p className="mt-1 flex-1 text-sm text-gris">{p.detalle}</p>
            <p className="mt-4 font-display text-3xl">{bs(p.precio)}</p>
            <div className="mt-4"><FormButton href={p.form}>Comprar</FormButton></div>
          </article>
        ))}
      </div>
    </>
  );
}
