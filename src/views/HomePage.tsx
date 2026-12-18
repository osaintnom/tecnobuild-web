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
import { Hero } from '@/sections/home/Hero';
import { Products } from '@/sections/home/Products';
import { How } from '@/sections/home/How';
import { Trust } from '@/sections/home/Trust';
import { Contact } from '@/sections/Contact';
import '@/sections/home/home.css';

export const homeMetadata = (locale: Locale): Metadata => {
  const t = (locale === 'en' ? en : es).meta;
  return { title: t.homeTitle, description: t.homeDesc, alternates: alternates(locale, 'home') };
};

// Portada en cinco bloques, una pregunta cada uno: ¿qué hacen? ¿qué traen? ¿cómo lo hacen? ¿por qué confiar? Agendá una reunión. El catálogo vive en /catalogo/ y la cotización en /cotizar/.
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <StructuredData locale={locale} page="home" />
      <SelectionProvider>
        <RecorridoProvider>
          <SmoothScroll />
          <Reveals />
          <PageChrome page="home" />
          <main>
            <Hero />
            <Products />
            <How />
            <Trust />
            <Contact />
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
