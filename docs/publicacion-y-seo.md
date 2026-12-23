# Publicación, dominio y SEO

- **Publicación:** cada push a `main` corre el workflow "Publicar en GitHub Pages" y publica https://tecno.build/ (export estático en `out/`).
- **Dominio:** `SITE_URL` en `src/content/site.ts`; canonical, sitemap y schema apuntan ahí.
- **DNS (GoDaddy):** 4 A + 4 AAAA a GitHub Pages, `www` CNAME a `osaintnom.github.io`; dominio cargado en Settings → Pages con HTTPS forzado. En GoDaddy también está el mail de Google Workspace (MX, SPF, DKIM, DMARC, TXT de Google): **no tocarlos**.
- **Search Console:** propiedad de dominio `tecno.build`, verificada por TXT, con `sitemap.xml` enviado.
- **Archivos:** `src/app/robots.ts`, `src/app/sitemap.ts`, favicon `src/app/icon.svg` + `apple-icon.png`, imagen para compartir `og.png` por idioma (`src/lib/og.tsx`; baja las fuentes de Google Fonts en el build), JSON-LD en `src/components/StructuredData.tsx` (Organization con Eurotechnologie como `parentOrganization`, `foundingDate`, WebSite y FAQPage desde «Tus dudas»).
- Página o pregunta nueva → sumarla al sitemap o al schema.
- Revisión de diseño y SEO: `revision/2026-11-26-revision-diseno-seo.md`.
- **Asistentes de IA:** `src/app/llms.txt/route.ts` genera `llms.txt` en el build desde «Tus dudas» y el catálogo. Los datos de la empresa están escritos ahí: si cambia un hecho, actualizarlo.
- **Títulos de página:** llevan las palabras por las que se busca (importación, terminaciones, rubros), no la tagline. Las páginas de familia comparten su foto y el catálogo publica la lista de familias en el JSON-LD.
- **Cotización** (`/cotizar/`, `/en/quote/`): indexada, con canonical y hreflang, en el sitemap (prioridad 0.5), en `llms.txt` y como `ContactPage` en el JSON-LD.
- **Estado al 22/12/2026:** Google y Bing no tenían ninguna página indexada (`site:tecno.build` sin resultados); el dominio se registró el 19/10/2026 y nadie lo enlaza. El sitio no bloquea nada: falta pedir la indexación en Search Console, darlo de alta en Bing Webmaster Tools y conseguir enlaces (Eurotechnologie, LinkedIn, Instagram, perfil de empresa en Google).
- **IndexNow (Bing, y por Bing ChatGPT, Copilot y DuckDuckGo):** la clave es el archivo `public/60b0410f563f0842dccd18e183ac6677.txt`. Después de publicar cambios grandes, avisar las URL del sitemap a `https://api.indexnow.org/indexnow`.
- **Nombre de marca:** el título de la portada empieza con TECNO.BUILD y el JSON-LD declara «Tecno Build» y «TecnoBuild» como nombres alternativos, para las búsquedas con el nombre separado.
