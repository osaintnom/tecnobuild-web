import type { Metadata } from 'next';
import { alternates, type Locale } from '@/i18n/config';
import { I18nProvider } from '@/i18n/I18nProvider';
import { es } from '@/i18n/es';
import { en } from '@/i18n/en';
import { SelectionProvider } from '@/state/selection';
import { RecorridoProvider } from '@/state/RecorridoProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Reveals } from '@/components/Reveals';
import { PageChrome } from '@/components/PageChrome';
import { Recorrido } from '@/components/recorrido/Recorrido';
import { SelectionSummary } from '@/components/SelectionSummary';
import { Toast } from '@/components/Toast';
import { Footer } from '@/components/Footer';
import { StructuredData } from '@/components/StructuredData';
import { Quote } from '@/sections/Quote';

export const quoteMetadata = (locale: Locale): Metadata => {
  const t = (locale === 'en' ? en : es).meta;
  return { title: t.quoteTitle, description: t.quoteDesc, alternates: alternates(locale, 'quote') };
};

// Cotización: la selección (con Editar, que abre el recorrido acá mismo) y el formulario. Todos los botones de cotizar llevan acá.
export function QuotePage({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <StructuredData locale={locale} page="quote" />
      <SelectionProvider>
        <RecorridoProvider>
          <SmoothScroll />
          <Reveals />
          <PageChrome page="quote" />
          <main>
            <Quote />
          </main>
          <Footer />
          <Recorrido />
          <SelectionSummary />
          <Toast />
        </RecorridoProvider>
      </SelectionProvider>
    </I18nProvider>
  );
}
