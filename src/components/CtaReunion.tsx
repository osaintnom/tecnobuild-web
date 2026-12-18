'use client';
import type { ReactNode } from 'react';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';

/** Bloques con botón de cierre propio (textos en home.meeting.cta). */
export type CtaBlock = 'products' | 'how' | 'trust' | 'about' | 'what' | 'projects';

/**
 * Cierre de cada bloque: el llamado principal, con el texto de cada bloque y el mismo estilo en todo el sitio (lleva al formulario
 * #reunion, que está al final de cada página que lo usa). `children`: un link secundario al lado (por ejemplo, al catálogo).
 */
/** Todos los cierres llevan el borde de brillo (btn-glow). `destacado`: además, centrado y un poco más grande (bloque 3 de Inicio). */
export function CtaReunion({ block, destacado = false, children }: { block: CtaBlock; destacado?: boolean; children?: ReactNode }) {
  const { t: { home: { meeting } } } = useI18n();
  return (
    <div className={`cta-row${destacado ? ' cta-glow' : ''}`}>
      <a className="btn btn-primary btn-glow" href="#reunion"><Txt>{meeting.cta[block]}</Txt></a>
      {children}
    </div>
  );
}
