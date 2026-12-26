import type { Metadata } from "next";
import Simulador from "@/components/panel/Simulador";

export const metadata: Metadata = {
  title: "Panel (prueba)",
  description: "Simulador del panel interno de la SCEIME con datos inventados.",
  robots: { index: false, follow: false },
};

export default function Panel() {
  return <Simulador />;
}
