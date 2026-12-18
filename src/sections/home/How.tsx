'use client';
import Link from 'next/link';
import { Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Recorrido } from './Recorrido';
import { CtaReunion } from '@/components/CtaReunion';
import { FabricaObra } from '@/components/flujo/FabricaObra';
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
 * 3 · ¿Cómo lo hacen? «De la fábrica a tu obra» tiene las dos cosas (pedido del usuario, 18/12/2026): el recorrido fijado de
 * 7 etapas (lo informativo) y, a continuación, el cuadro animado de la fábrica a la obra con lo que viaja entre las dos.
 * Debajo, China (y la Argentina, si hay texto), un solo «Para saber más» hacia Qué hacemos y el llamado.
 */
export function How() {
  const { t: { home: { how: t, route, more } }, href } = useI18n();
  const showArg = t.arg.some((a) => !esPend(a.title));
  return (
    <>
      <Recorrido />
      <section className="sec sec-dark tone-dark sec-fo" data-tone="dark" aria-label={route.title}>
        <div className="wrap"><FabricaObra /></div>
      </section>
      <section className="sec sec-alt sec-duo" data-tone="light" aria-label={t.routeAria}>
        <div className="wrap">
          <div className={`duo${showArg ? '' : ' solo'}`}>
            <ChinaColumn />
            {showArg && <ArgColumn />}
          </div>
          <p className="more"><Link className="link" href={href('what')}><Txt>{more.what}</Txt></Link></p>
          <CtaReunion />
        </div>
      </section>
    </>
  );
}
