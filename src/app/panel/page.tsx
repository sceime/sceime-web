import type { Metadata } from "next";
import Simulador from "@/components/panel/Simulador";

export const metadata: Metadata = {
  title: "Panel de la directiva",
  description: "Panel interno de la directiva de la SCEIME.",
  robots: { index: false, follow: false },
};

export default function Panel() {
  return <Simulador />;
}
