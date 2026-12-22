'use client';
import Link from 'next/link';
import { Txt } from '@/components/Txt';
import { Recorrido } from './Recorrido';
import { Equipo } from './Equipo';
import { CtaReunion } from '@/components/CtaReunion';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * 3 · ¿Cómo lo hacen? «De la fábrica a tu obra»: el recorrido fijado de 7 etapas. El cuadro animado de la fábrica a la obra
 * (src/components/flujo/FabricaObra.tsx) salió de Inicio por pedido del usuario (18/12/2026) y queda en el repo sin usar.
 * Debajo, el equipo en China y en la Argentina (Equipo.tsx), un solo «Para saber más» hacia Qué hacemos y el llamado.
 */
export function How() {
  const { t: { home: { how: t, more } }, href } = useI18n();
  return (
    <>
      <Recorrido />
      <section className="sec sec-alt sec-duo" data-tone="light" aria-label={t.routeAria}>
        <div className="wrap">
          <h2 className="h2 duo-title" id="duo-title"><Txt>{t.duoTitle}</Txt></h2>
          <Equipo />
          <p className="more"><Link className="link" href={href('what')}><Txt>{more.what}</Txt></Link></p>
          <CtaReunion block="how" destacado />
        </div>
      </section>
    </>
  );
}
