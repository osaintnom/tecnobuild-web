'use client';
import Link from 'next/link';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { publicUrl } from '@/content/catalog';
import { esPend } from '@/content/pendiente';
import { useI18n } from '@/i18n/I18nProvider';

/** Columna «Nuestro equipo está en China.» (recorrido aprobado): foto, título y 5 pasos. Se usa en la portada y en Qué hacemos. */
export function ChinaColumn() {
  const { t: { home: { how: t, illustrative } } } = useI18n();
  return (
    <article className="duo-col">
      <Foto src={publicUrl('/fotos/taller-corte.jpg')} alt={t.photoChina} label={illustrative} ratio="16 / 9" />
      <h3 className="duo-k"><Txt>{t.chinaK}</Txt></h3>
      <ol className="steps">
        {t.china.map((s, i) => (
          <li key={i}>
            <span className="st-n" aria-hidden="true">{i + 1}</span>
            <div><b><Txt>{s.title}</Txt></b> <span><Txt>{s.body}</Txt></span></div>
          </li>
        ))}
      </ol>
    </article>
  );
}

/** Columna «En la Argentina»: foto, título y 3 ítems. Se muestra solo si tiene texto (no marcadores de «sin confirmar»). */
export function ArgColumn() {
  const { t: { home: { how: t } } } = useI18n();
  return (
    <article className="duo-col">
      <Foto src={publicUrl('/fotos/logistica.jpg')} alt={t.photoArg} label="" ratio="16 / 9" pos="center 55%" />
      <h3 className="duo-k"><Txt>{t.argK}</Txt></h3>
      <ul className="steps">
        {t.arg.map((s, i) => (
          <li key={i}>
            <span className="st-n st-dot" aria-hidden="true" />
            <div><b><Txt>{s.title}</Txt></b> <span><Txt>{s.body}</Txt></span></div>
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * 3 · ¿Cómo lo hacen? Un solo bloque: el mapa con el hilo de Shenzhen a Buenos Aires, los 7 pasos en una fila y, debajo, China
 * (y Argentina, si hay texto). Un solo «Para saber más», hacia Qué hacemos.
 */
export function How() {
  const { t: { home: { how: t, more } }, href } = useI18n();
  const showArg = t.arg.some((a) => !esPend(a.title));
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
      <div className={`duo${showArg ? '' : ' solo'}`}>
        <ChinaColumn />
        {showArg && <ArgColumn />}
      </div>
      <p className="more"><Link className="link" href={href('what')}><Txt>{more.what}</Txt></Link></p>
    </Section>
  );
}
