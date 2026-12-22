import type { Metadata } from 'next';
import { alternates, type Locale } from '@/i18n/config';
import { es } from '@/i18n/es';
import { en } from '@/i18n/en';
import { PageShell } from '@/components/PageShell';
import { Contact } from '@/sections/Contact';
import { Closing } from '@/sections/home/Closing';
import { AboutBody } from '@/sections/pages/About';
import { WhatBody } from '@/sections/pages/What';
import { ProjectsBody } from '@/sections/pages/Projects';
import '@/sections/home/home.css';
import '@/sections/home/mobile.css';
import '@/sections/pages/pages.css';

type Inner = 'about' | 'what' | 'projects';

/** Metadatos de las páginas interiores: por ahora solo el nombre de la página; la descripción es la de la portada hasta que Negocio la entregue. */
export const innerMetadata = (locale: Locale, page: Inner): Metadata => {
  const t = (locale === 'en' ? en : es).meta;
  return { title: t.pageTitles[page], description: t.homeDesc, alternates: alternates(locale, page) };
};

const BODY = { about: AboutBody, what: WhatBody, projects: ProjectsBody } as const;

export function InnerPage({ locale, page }: { locale: Locale; page: Inner }) {
  const Body = BODY[page];
  return (
    <PageShell locale={locale} page={page}>
      <Body />
      <Closing block={page} />
      <Contact bare />
    </PageShell>
  );
}
