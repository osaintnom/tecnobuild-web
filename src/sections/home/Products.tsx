'use client';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { ProductStrip } from '@/components/ProductStrip';
import { CtaReunion } from '@/components/CtaReunion';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * 2 · ¿Qué traen? Un solo bloque (pedido del usuario, 18/12/2026): título, bajada y el carrusel de fotos de barandas, ventanas y
 * mamparas, cada una con su línea corta. Cierra con lo demás que traemos y el llamado. El edificio animado ya no va acá
 * (los componentes quedan en src/components/edificio/).
 */
export function Products() {
  const { t: { home: { products: t }, hero }, href } = useI18n();
  const descs = Object.fromEntries(t.items.map((p) => [p.id, p.desc]));
  return (
    <Section id="traemos" title={t.title} lead={t.lead}>
      <ProductStrip bare descs={descs} />
      <p className="also-line"><Txt>{t.alsoMore}</Txt></p>
      <CtaReunion block="products">
        <Link className="btn btn-text" href={href('catalog')}>{hero.stripAll}</Link>
      </CtaReunion>
    </Section>
  );
}
