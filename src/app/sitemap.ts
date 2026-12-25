import type { MetadataRoute } from "next";
import { SITE, NAV } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [...NAV.map((n) => n.href), "/unete", "/verificar"];
  return rutas.map((r) => ({ url: `${SITE.url}${r === "/" ? "" : r}`, changeFrequency: "weekly", priority: r === "/" ? 1 : 0.7 }));
}
