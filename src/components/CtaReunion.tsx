'use client';
import type { ReactNode } from 'react';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Cierre de cada bloque: el llamado principal «Agendá una reunión», el mismo botón en todo el sitio (lleva al formulario
 * #reunion, que está al final de cada página que lo usa). `children`: un link secundario al lado (por ejemplo, al catálogo).
 */
export function CtaReunion({ children }: { children?: ReactNode }) {
  const { t: { home: { meeting } } } = useI18n();
  return (
    <div className="cta-row">
      <a className="btn btn-primary" href="#reunion"><Txt>{meeting.send}</Txt></a>
      {children}
    </div>
  );
}
