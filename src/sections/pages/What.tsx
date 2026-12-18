'use client';
import { PageHero } from '@/components/PageHero';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { esPend } from '@/content/pendiente';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Qué hacemos: quién hace qué en cada etapa. Inicio muestra los 7 pasos como títulos y el cuadro China / Argentina;
 * acá solo entran las etapas con información nueva (las pendientes no aparecen hasta que haya hechos confirmados).
 */
export function WhatBody() {
  const { t: { pages: { what: t }, home: { illustrative, how } } } = useI18n();
  const etapas = t.stages.map((e, i) => ({ ...e, i })).filter((e) => !esPend(e.body));
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} />
      <Section id="etapas" title={t.stagesTitle}>
        <ol className="etapas">
          {etapas.map((e) => (
            <li key={e.i}>
              <Foto src={publicUrl(e.photo)} alt={e.alt} label={illustrative} ratio="4 / 3" />
              <div className="etapa-body">
                <span className="prod-n" aria-hidden="true">{String(e.i + 1).padStart(2, '0')}</span>
                <h3 className="h3"><Txt>{how.steps[e.i]}</Txt></h3>
                <p className="etapa-txt"><Txt>{e.body}</Txt></p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
