'use client';
import Link from 'next/link';
import { Txt } from '@/components/Txt';
import { Fachada } from '@/components/edificio/Fachada';
import type { CtaBlock } from '@/components/CtaReunion';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Cierre (rescatado de la rama rediseno, pedido del usuario): la fachada en líneas con el hilo naranja que llega por el piso,
 * sube por el edificio y sale hacia el botón. El título es el aprobado («Hablemos de tu obra.»); el botón lleva al formulario
 * que sigue, y «Ver catálogo» al catálogo.
 */
/** `block`: en las páginas de detalle el botón lleva el texto de esa página; en Inicio, «Agendá una reunión». */
export function Closing({ block }: { block?: CtaBlock } = {}) {
  const { t: { home: { meeting }, chrome }, href } = useI18n();
  return (
    <section className="close tone-dark" id="cierre" data-tone="dark">
      <div className="wrap close-in">
        <div className="close-tx">
          <h2 className="h2 close-title rv"><Txt>{meeting.title}</Txt></h2>
          <div className="close-cta">
            <a className="btn btn-primary btn-glow" href="#reunion"><Txt>{block ? meeting.cta[block] : meeting.send}</Txt></a>
            <Link className="btn btn-ghost" href={href('catalog')}>{chrome.seeCatalog}</Link>
          </div>
        </div>
        <Fachada />
      </div>
    </section>
  );
}
