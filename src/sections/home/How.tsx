'use client';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * 3 · ¿Cómo lo hacen? Resumen: el mapa con el hilo de Shenzhen a Buenos Aires y los 7 pasos en una fila (solo títulos).
 * El detalle de cada paso y lo que pasa en la Argentina viven en Qué hacemos: acá no se repite. Un solo «Para saber más».
 */
export function How() {
  const { t: { home: { how: t, more } }, href } = useI18n();
  return (
    <Section id="como" tone="alt" title={t.title} lead={t.lead}>
      <div className="panel-mapa"><Mapa roles={t.map.roles} aria={t.map.aria} listAria={t.map.listAria} /></div>
      <ol className="pasos" aria-label={t.routeAria}>
        {t.steps.map((p, i) => (
          <li key={i}>
            <span className="pasos-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="pasos-t"><Txt>{p}</Txt></span>
          </li>
        ))}
      </ol>
      <p className="more"><Link className="link" href={href('what')}><Txt>{more.what}</Txt></Link></p>
    </Section>
  );
}
