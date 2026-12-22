import type { Metadata } from 'next';
import { alternates, type Locale } from '@/i18n/config';
import { es } from '@/i18n/es';
import { en } from '@/i18n/en';
import { PageShell } from '@/components/PageShell';
import { Hero } from '@/sections/home/Hero';
import { Products } from '@/sections/home/Products';
import { How } from '@/sections/home/How';
import { Trust } from '@/sections/home/Trust';
import { Contact } from '@/sections/Contact';
import { Closing } from '@/sections/home/Closing';
import '@/sections/home/home.css';
import '@/sections/home/mobile.css';

export const homeMetadata = (locale: Locale): Metadata => {
  const t = (locale === 'en' ? en : es).meta;
  return { title: t.homeTitle, description: t.homeDesc, alternates: alternates(locale, 'home') };
};

// Portada en cinco bloques, una pregunta cada uno: ¿qué hacen? ¿qué traen? ¿cómo lo hacen? ¿por qué confiar? Agendá una reunión.
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} page="home">
      <Hero />
      <Products />
      <How />
      <Trust />
      <Closing />
      <Contact bare />
    </PageShell>
  );
}
