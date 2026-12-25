import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import SmoothScroll from "@/components/SmoothScroll";
import Fx from "@/components/Fx";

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
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Josefin+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <Intro />
        <SmoothScroll />
        <Fx />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
