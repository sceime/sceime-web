import type { Metadata } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/josefin-sans/700.css";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import SmoothScroll from "@/components/SmoothScroll";
import Fx from "@/components/Fx";
import Progreso from "@/components/Progreso";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.sigla} — ${SITE.nombre} · UMSA`, template: `%s · ${SITE.sigla} UMSA` },
  description: SITE.descripcion,
  openGraph: { title: `${SITE.sigla} · UMSA`, description: SITE.descripcion, url: SITE.url, siteName: SITE.sigla, locale: "es_BO", type: "website", images: ["/logo-sceime.png"] },
  icons: { icon: "/logo-sceime.svg" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: `${SITE.sigla} — ${SITE.nombre}`,
  alternateName: SITE.sigla,
  url: SITE.url,
  logo: `${SITE.url}/logo-sceime.png`,
  email: SITE.correo,
  parentOrganization: { "@type": "CollegeOrUniversity", name: SITE.universidad },
  foundingDate: "2013-04-19",
  address: { "@type": "PostalAddress", addressLocality: "La Paz", addressCountry: "BO" },
  sameAs: SITE.redes.map((r) => r.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("sceime-tema")||"claro";if(t==="claro")document.documentElement.dataset.tema="claro"}catch(e){document.documentElement.dataset.tema="claro"}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <Intro />
        <SmoothScroll />
        <Fx />
        <Progreso />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
