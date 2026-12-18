import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { familyPath, LOCALES, ROUTES, type PageId } from '@/i18n/config';
import { CATALOGO, FAMILIAS } from '@/content/catalog';

// sitemap.xml: cada página y cada familia del catálogo en los dos idiomas, con sus alternativas (hreflang).
export const dynamic = 'force-static';

const PRIORITY: Record<PageId, number> = { home: 1, about: 0.8, what: 0.8, projects: 0.8, catalog: 0.8, quote: 0.5 };

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PRIORITY) as PageId[]).flatMap((page) =>
    LOCALES.map((locale) => ({
      url: SITE_URL + ROUTES[locale][page],
      changeFrequency: page === 'catalog' ? ('weekly' as const) : ('monthly' as const),
      priority: PRIORITY[page],
      ...(page === 'catalog' ? { lastModified: CATALOGO.generado } : {}),
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + ROUTES[l][page]])) },
    })),
  ).concat(
    FAMILIAS.flatMap((f) =>
      LOCALES.map((locale) => ({
        url: SITE_URL + familyPath(locale, f.codigo),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
        lastModified: CATALOGO.generado,
        ...(f.foto ? { images: [SITE_URL + f.foto] } : {}),
        alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + familyPath(l, f.codigo)])) },
      })),
    ),
  );
}
