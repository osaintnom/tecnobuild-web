'use client';
import { type ReactNode, useState } from 'react';
import Link from 'next/link';
import { Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Recorrido } from './Recorrido';
import { CtaReunion } from '@/components/CtaReunion';
import { publicUrl } from '@/content/catalog';
import { esPend } from '@/content/pendiente';
import { useI18n } from '@/i18n/I18nProvider';

/** Pasos de cada columna: número, título y texto, siempre a la vista. */
function Pasos({ items, orden }: { items: { title: ReactNode; body: ReactNode }[]; orden: boolean }) {
  const Lista = orden ? 'ol' : 'ul';
  return (
    <Lista className="steps">
      {items.map((s, i) => (
        <li key={i}>
          <span className="st-n" aria-hidden="true">{i + 1}</span>
          <div><b><Txt>{s.title}</Txt></b> <span><Txt>{s.body}</Txt></span></div>
        </li>
      ))}
    </Lista>
  );
}

/** Columna «Nuestro equipo está en China.» (recorrido aprobado): foto, título y 5 pasos. Se usa en la portada y en Qué hacemos. */
export function ChinaColumn() {
  const { t: { home: { how: t } } } = useI18n();
  return (
    <article className="duo-col">
      <Foto src={publicUrl('/fotos/taller-corte.jpg')} alt={t.photoChina} ratio="16 / 9" />
      <h3 className="duo-k"><Txt>{t.chinaK}</Txt></h3>
      <p className="duo-lead"><Txt>{t.chinaLead}</Txt></p>
      <Pasos items={t.china} orden={true} />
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
      <p className="duo-lead"><Txt>{t.argLead}</Txt></p>
      <Pasos items={t.arg} orden={false} />
    </article>
  );
}

/**
 * 3 · ¿Cómo lo hacen? «De la fábrica a tu obra»: el recorrido fijado de 7 etapas. El cuadro animado de la fábrica a la obra
 * (src/components/flujo/FabricaObra.tsx) salió de Inicio por pedido del usuario (18/12/2026) y queda en el repo sin usar.
 * Debajo, China (y la Argentina, si hay texto), un solo «Para saber más» hacia Qué hacemos y el llamado.
 */
export function How() {
  const { t: { home: { how: t, more } }, href } = useI18n();
  const showArg = t.arg.some((a) => !esPend(a.title));
  // Celular y tablet: se ve un lugar por vez y se elige con el selector (mobile.css). En desktop, las dos columnas.
  const [lugar, setLugar] = useState<'china' | 'arg'>('china');
  return (
    <>
      <Recorrido />
      <section className="sec sec-alt sec-duo" data-tone="light" aria-label={t.routeAria}>
        <div className="wrap">
          <h2 className="h2 duo-title" id="duo-title"><Txt>{t.duoTitle}</Txt></h2>
          {showArg && (
            <div className="duo-sel" role="group" aria-labelledby="duo-title">
              <button type="button" aria-pressed={lugar === 'china'} onClick={() => setLugar('china')}><Txt>{t.chinaK}</Txt></button>
              <button type="button" aria-pressed={lugar === 'arg'} onClick={() => setLugar('arg')}><Txt>{t.argK}</Txt></button>
            </div>
          )}
          <div className={`duo${showArg ? '' : ' solo'}`} data-lugar={lugar}>
            <ChinaColumn />
            {showArg && <ArgColumn />}
          </div>
          <p className="more"><Link className="link" href={href('what')}><Txt>{more.what}</Txt></Link></p>
          <CtaReunion block="how" destacado />
        </div>
      </section>
    </>
  );
}
