import Script from 'next/script';
import { GA_ID } from '@/content/site';

// Google Analytics 4. Con GA_ID en null no carga nada y track() no hace nada.
// Eventos que manda el sitio (ver docs/sitio.md, «Analítica»).

type Gtag = (...args: unknown[]) => void;

/** Manda un evento a GA4. Sin GA_ID, o antes de que cargue el script, no hace nada. */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (!GA_ID || typeof window === 'undefined') return;
  (window as unknown as { gtag?: Gtag }).gtag?.('event', event, params);
}

/** Script de GA4 para el layout raíz. */
export function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
