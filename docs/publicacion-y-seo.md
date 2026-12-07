# Publicación, dominio y SEO

- **Publicación:** cada push a `main` corre el workflow "Publicar en GitHub Pages" y publica https://tecno.build/ (export estático en `out/`).
- **Dominio:** `SITE_URL` en `src/content/site.ts`; canonical, sitemap y schema apuntan ahí.
- **DNS (GoDaddy):** 4 A + 4 AAAA a GitHub Pages, `www` CNAME a `osaintnom.github.io`; dominio cargado en Settings → Pages con HTTPS forzado. En GoDaddy también está el mail de Google Workspace (MX, SPF, DKIM, DMARC, TXT de Google): **no tocarlos**.
- **Search Console:** propiedad de dominio `tecno.build`, verificada por TXT, con `sitemap.xml` enviado.
- **Archivos:** `src/app/robots.ts`, `src/app/sitemap.ts`, favicon `src/app/icon.svg` + `apple-icon.png`, imagen para compartir `og.png` por idioma (`src/lib/og.tsx`; baja las fuentes de Google Fonts en el build), JSON-LD en `src/components/StructuredData.tsx` (Organization con Eurotechnologie como `parentOrganization`, `foundingDate`, WebSite y FAQPage desde «Tus dudas»).
- Página o pregunta nueva → sumarla al sitemap o al schema.
- Revisión de diseño y SEO: `revision/2026-11-26-revision-diseno-seo.md`.
