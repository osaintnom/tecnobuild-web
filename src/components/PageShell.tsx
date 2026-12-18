import { I18nProvider } from '@/i18n/I18nProvider';
import type { Locale, PageId } from '@/i18n/config';
import { SelectionProvider } from '@/state/selection';
import { RecorridoProvider } from '@/state/RecorridoProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Reveals } from '@/components/Reveals';
import { PageChrome } from '@/components/PageChrome';
import { Recorrido } from '@/components/recorrido/Recorrido';
import { SelectionSummary } from '@/components/SelectionSummary';
import { Toast } from '@/components/Toast';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { SiteMotion } from '@/components/SiteMotion';
import { RevisionMode } from '@/components/RevisionMode';
import { StructuredData } from '@/components/StructuredData';

/** Lo que comparten todas las páginas del sitio: idioma, selección, encabezado, pie y recorrido del catálogo. */
export function PageShell({ locale, page, children }: { locale: Locale; page: PageId; children: React.ReactNode }) {
  return (
    <I18nProvider locale={locale}>
      <StructuredData locale={locale} page={page} />
      <SelectionProvider>
        <RecorridoProvider>
          <SmoothScroll />
          <Reveals />
          <RevisionMode />
          <SiteMotion />
          <PageChrome page={page} />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <Recorrido />
          <SelectionSummary />
          <Toast />
        </RecorridoProvider>
      </SelectionProvider>
    </I18nProvider>
  );
}
