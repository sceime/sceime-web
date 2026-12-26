import type { Metadata } from "next";
import Demo from "@/components/panel/Demo";

export const metadata: Metadata = {
  title: "Demostración del panel",
  description: "Prueba cómo trabaja cada cargo de la directiva de la SCEIME, con datos inventados.",
  robots: { index: false, follow: false },
};

export default function PanelDemo() {
  return <Demo />;
}
