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
    '> TECNO.BUILD (también escrito Tecno Build o TecnoBuild), by Eurotechnologie Group, importa terminaciones de obra directo de fábrica, desde China, para desarrolladoras y constructoras del Área Metropolitana de Buenos Aires (AMBA), Argentina. Especializados en vidrio y aluminio: barandas, ventanas y mamparas. La instalación es opcional. Sitio: https://tecno.build/',
    '',
    'In English: TECNO.BUILD (Tecno Build) imports building fit-out straight from factories in China for developers and builders in Greater Buenos Aires, Argentina. Specialized in glass and aluminum: railings, windows and shower enclosures. Installation is optional.',
    '',
    '## Datos',
    '',
    `- Categorías: ${es.hero.cats.join(', ')}, entre otras.`,
    '- Origen: fábricas en Asia, muchas en la zona de Shenzhen. El material viaja directo de la fábrica a la Argentina.',
    '- Oficinas: Buenos Aires (venta e instalación), Hong Kong (búsqueda de fábricas).',
    `- Respaldo: Eurotechnologie Group (${EUROTECHNOLOGIE_URL}), que exporta desde China a Latinoamérica desde 2004. TECNO.BUILD arrancó a mediados de 2026.`,
    '- Precios: a cotizar según la obra.',
    `- Contacto: ${CONTACT.email}${CONTACT.whatsapp ? `, WhatsApp ${CONTACT.whatsapp}` : ''}.`,
    '',
    '## Páginas',
    '',
    `- [Inicio](${SITE_URL}${ROUTES.es.home})`,
    `- [Nosotros](${SITE_URL}${ROUTES.es.about})`,
    `- [Qué hacemos](${SITE_URL}${ROUTES.es.what})`,
    `- [Proyectos](${SITE_URL}${ROUTES.es.projects})`,
    `- [Catálogo](${SITE_URL}${ROUTES.es.catalog})`,
    `- [Pedí tu cotización](${SITE_URL}${ROUTES.es.quote})`,
    `- [Home (English)](${SITE_URL}${ROUTES.en.home})`,
    `- [About us (English)](${SITE_URL}${ROUTES.en.about})`,
    `- [What we do (English)](${SITE_URL}${ROUTES.en.what})`,
    `- [Projects (English)](${SITE_URL}${ROUTES.en.projects})`,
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
