'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CONTACT, whatsappUrl } from '@/content/site';
import { ROUTES } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';
import { track } from '@/lib/analytics';

const trim = (p: string) => p.replace(/\/+$/, '');

/**
 * Botón flotante de WhatsApp (traído de la rama rediseno). Canal secundario: el llamado principal sigue siendo la reunión.
 * No va en la página de cotización (su único objetivo es el formulario). Se oculta cuando está a la vista el bloque de la
 * reunión (#reunion) o el pie, que ya muestran el WhatsApp, y mientras hay una hoja abierta (<dialog> modal).
 * Sin número en CONTACT no se muestra.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const { locale, t: { chrome: t } } = useI18n();
  const [off, setOff] = useState(false);

  useEffect(() => {
    setOff(false);
    const targets = [...document.querySelectorAll('#reunion, .foot')];
    if (!targets.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setOff(seen.size > 0);
    }, { threshold: 0 });
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (!CONTACT.whatsapp) return null;
  if (trim(pathname ?? '') === trim(ROUTES[locale].quote)) return null;

  return (
    <a className={`wa-float${off ? ' is-off' : ''}`} href={whatsappUrl(CONTACT.whatsapp, t.whatsappMsg)}
      target="_blank" rel="noopener noreferrer" aria-label={t.whatsappAria} tabIndex={off ? -1 : undefined}
      onClick={() => track('whatsapp_click', { form: 'flotante' })}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9.3 7.9c-.4 0-.9.4-1 1-.2 1.4.6 3.1 2 4.5 1.4 1.4 3.1 2.2 4.5 2 .6-.1 1-.6 1-1l-.1-.7-2-.9-.9.9c-1-.4-2.1-1.4-2.5-2.5l.9-.9-.9-2z" fill="currentColor" />
      </svg>
      <span className="wa-txt" aria-hidden="true">{t.whatsapp}</span>
    </a>
  );
}
