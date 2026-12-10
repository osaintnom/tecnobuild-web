import { CONTACT, EUROTECHNOLOGIE_URL, SITE_URL } from '@/content/site';
import { familyPath, ROUTES } from '@/i18n/config';
import { CATALOGO, FAMILIAS, RUBROS } from '@/content/catalog';
import { clean, textOf } from '@/components/StructuredData';
import { es } from '@/i18n/es';

// llms.txt: resumen en texto plano para asistentes de IA. Se genera en el build con las preguntas
// del sitio y el catálogo. Solo hechos permitidos (ver CLAUDE.md: sin garantías, plazos ni cifras).
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# TECNO.BUILD',
    '',
    '> TECNO.BUILD by Eurotechnologie Group importa terminaciones de obra directo de fábrica para desarrolladoras y constructoras del Área Metropolitana de Buenos Aires (AMBA), Argentina, con un solo responsable desde la compra hasta la obra. La instalación es opcional.',
    '',
    'In English: TECNO.BUILD imports building fit-out (flooring and wall cladding, doors, kitchens, bathrooms) straight from factories in Asia for developers and builders in Greater Buenos Aires, Argentina. Installation is optional.',
    '',
    '## Datos',
    '',
    `- Categorías: ${es.hero.cats.join(', ')}, entre otras.`,
    '- Origen: fábricas en Asia, muchas en la zona de Shenzhen. El material viaja directo de la fábrica a la Argentina.',
    '- Oficinas: Buenos Aires (venta e instalación), Hong Kong (búsqueda de fábricas), Miami (administración).',
    `- Respaldo: Eurotechnologie Group (${EUROTECHNOLOGIE_URL}), que importa productos de computación desde 2001. TECNO.BUILD arrancó a mediados de 2026.`,
    '- Precios: a cotizar según la obra.',
    `- Contacto: ${CONTACT.email}${CONTACT.whatsapp ? `, WhatsApp ${CONTACT.whatsapp}` : ''}.`,
    '',
    '## Preguntas frecuentes',
    '',
    ...es.faq.items.flatMap((i) => [`### ${clean(textOf(i.q))}`, '', clean(textOf(i.a)), '']),
    '## Páginas',
    '',
    `- [Quiénes somos](${SITE_URL}${ROUTES.es.home})`,
    `- [Catálogo](${SITE_URL}${ROUTES.es.catalog})`,
    `- [Pedí tu cotización](${SITE_URL}${ROUTES.es.quote})`,
    `- [About (English)](${SITE_URL}${ROUTES.en.home})`,
    `- [Catalog (English)](${SITE_URL}${ROUTES.en.catalog})`,
    `- [Request a quote (English)](${SITE_URL}${ROUTES.en.quote})`,
    '',
    ...(CATALOGO.prueba ? ['El catálogo todavía tiene datos de prueba: no está confirmado.', ''] : []),
    ...RUBROS.flatMap((rubro) => [
      `## Catálogo: ${rubro}`,
      '',
      ...FAMILIAS.filter((f) => f.rubro === rubro).map((f) => `- [${f.nombre}](${SITE_URL}${familyPath('es', f.codigo)}): ${f.codigo}, ${f.categoria}`),
      '',
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
