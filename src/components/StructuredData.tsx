import { isValidElement, type ReactNode } from 'react';
import { CONTACT, EUROTECHNOLOGIE_URL, SITE_URL } from '@/content/site';
import { ROUTES, type Locale, type PageId } from '@/i18n/config';
import { es } from '@/i18n/es';
import { en } from '@/i18n/en';
import { catalogText } from '@/i18n/catalog-text';
import { FAMILIAS, RUBROS } from '@/content/catalog';
import { familyPath } from '@/i18n/config';

// Datos estructurados (schema.org, JSON-LD) para buscadores y asistentes de IA.
// Solo hechos que ya están en la página (ver CLAUDE.md: nada de garantías, plazos ni cifras).

/** Texto plano de un fragmento del diccionario (las respuestas de «Tus dudas» tienen <b> y links). */
export function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const { type, props } = node;
    // Componentes simples (EtgLink): se renderizan para sacar su texto.
    if (typeof type === 'function') return textOf((type as (p: object) => ReactNode)(props));
    return textOf(props.children);
  }
  return '';
}

export const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/** Empresa y sitio: los mismos nodos en todas las páginas, así los @id siempre se resuelven. */
export function siteNodes(locale: Locale): object[] {
  const t = locale === 'en' ? en : es;
  const ct = catalogText(locale);
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'TECNO.BUILD',
      alternateName: 'TECNO.BUILD by Eurotechnologie Group',
      url: SITE_URL + '/',
      logo: `${SITE_URL}/marca/tb-512.png`,
      email: CONTACT.email,
      ...(CONTACT.whatsapp ? { telephone: CONTACT.whatsapp.replace(/[^\d+]/g, '') } : {}),
      description: t.meta.homeDesc,
      slogan: t.hero.title.join(' '),
      knowsAbout: [...t.hero.cats, ...RUBROS.map(ct.rubro)],
      location: ['Buenos Aires', 'Hong Kong', 'Miami'].map((name) => ({ '@type': 'Place', name })),
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT.email, availableLanguage: ['es', 'en'] },
      areaServed: { '@type': 'AdministrativeArea', name: locale === 'en' ? 'Greater Buenos Aires (AMBA), Argentina' : 'Área Metropolitana de Buenos Aires (AMBA), Argentina' },
      address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
      parentOrganization: { '@type': 'Organization', name: 'Eurotechnologie Group', url: EUROTECHNOLOGIE_URL, foundingDate: '2001' },
    },
    { '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: 'TECNO.BUILD', inLanguage: ['es-AR', 'en'], publisher: { '@id': ORG_ID } },
  ];
}

function graph(locale: Locale, page: PageId) {
  const t = locale === 'en' ? en : es;
  const nodes = siteNodes(locale);
  if (page === 'catalog') {
    const ct = catalogText(locale);
    nodes.push({
      '@type': 'CollectionPage',
      url: SITE_URL + ROUTES[locale].catalog,
      name: t.meta.catalogTitle,
      isPartOf: { '@id': SITE_ID },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: FAMILIAS.length,
        itemListElement: FAMILIAS.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: ct.fam(f).nombre, url: SITE_URL + familyPath(locale, f.codigo) })),
      },
    });
  } else if (page === 'quote') {
    nodes.push({
      '@type': 'ContactPage',
      url: SITE_URL + ROUTES[locale].quote,
      name: t.meta.quoteTitle,
      inLanguage: locale === 'en' ? 'en' : 'es-AR',
      isPartOf: { '@id': SITE_ID },
    });
  } else {
    nodes.push({
      '@type': 'FAQPage',
      url: SITE_URL + ROUTES[locale].home,
      inLanguage: locale === 'en' ? 'en' : 'es-AR',
      mainEntity: t.faq.items.map((i) => ({
        '@type': 'Question',
        name: clean(textOf(i.q)),
        acceptedAnswer: { '@type': 'Answer', text: clean(textOf(i.a)) },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Bloque JSON-LD. «<» escapado para que el JSON nunca cierre el <script>. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function StructuredData({ locale, page }: { locale: Locale; page: PageId }) {
  return <JsonLd data={graph(locale, page)} />;
}
