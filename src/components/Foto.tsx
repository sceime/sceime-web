import { foto } from "@/lib/site";
import medidas from "@/lib/fotos-medidas.json";

const M = medidas as Record<string, number[]>;

/** Foto con su tamaño real declarado: evita saltos de la página mientras carga. */
export default function Foto({ f, alt, className = "", prioridad = false }: { f: string; alt: string; className?: string; prioridad?: boolean }) {
  const [w, h] = M[f] ?? [800, 600];
  return <img src={foto(f)} alt={alt} width={w} height={h} loading={prioridad ? "eager" : "lazy"} decoding="async" className={className} />;
}
