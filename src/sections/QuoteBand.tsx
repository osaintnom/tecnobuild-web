'use client';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection } from '@/state/selection';

/** Cierre del catálogo: cuántos modelos hay en la selección y el botón a la página de cotización. */
export function QuoteBand() {
  const { selection } = useSelection();
  const { t: { quote: t, common }, href } = useI18n();
  return (
    <section className="q-band tone-dark" data-tone="dark">
      <div className="wrap q-band-in">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h3">{t.bandTitle(selection.size)}</h2>
        </div>
        <Link className="btn btn-primary" href={href('quote')}>{common.requestQuote}</Link>
      </div>
    </section>
  );
}
