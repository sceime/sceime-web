# SCEIME — Plataforma web

Página oficial de la Sociedad Científica de Estudiantes MEC · ELM · MTR · ATZ — UMSA.
Hecha con **Next.js + Tailwind**, publicada en **Netlify**. (Login y base de datos con Supabase: próxima fase.)

## Dónde está cada cosa
| Carpeta / archivo | Qué es |
|---|---|
| `src/lib/site.ts` | **Todo el contenido editable**: cursos, productos, comunicados, directiva, enlaces de Google Forms |
| `src/app/` | Las páginas (`page.tsx` = inicio; cada carpeta = una página: `cursos`, `tienda`…) |
| `src/components/` | Piezas reutilizables: logo, intro animada, menú, engranajes |
| `src/lib/logo-paths.ts` | El logo 2027 vectorizado por piezas (arcos, engranaje, circuitos, texto) |
| `src/app/globals.css` | Colores de la sociedad y animaciones |
| `public/` | Imágenes públicas (logo PNG y SVG) |

## Cambiar contenido
Edita `src/lib/site.ts`. Lo marcado `ejemplo: true` es de muestra: reemplázalo y quita esa línea.
Para activar un botón de pago, pega el enlace del Google Form en el campo `form` de ese curso o producto.

## Probar en tu computadora
```
npm install
npm run dev
```
y abre http://localhost:3000
