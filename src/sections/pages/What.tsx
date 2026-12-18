'use client';
import { PageHero } from '@/components/PageHero';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Qué hacemos: el detalle de cada etapa (Inicio solo muestra los títulos) y lo que pasa en la Argentina.
 * No repite el mapa ni las columnas de Inicio; la instalación opcional es la última etapa.
 */
export function WhatBody() {
  const { t: { pages: { what: t }, home: { illustrative, how } } } = useI18n();
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} />

      <Section id="etapas" title={t.stagesTitle}>
        <ol className="etapas">
          {t.stages.map((e, i) => (
            <li key={i}>
              <Foto src={publicUrl(e.photo)} alt={e.alt} label={illustrative} ratio="4 / 3" />
              <div className="etapa-body">
                <span className="prod-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3"><Txt>{how.steps[i]}</Txt></h3>
                <p className="etapa-txt"><Txt>{e.body}</Txt></p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="argentina" tone="alt" title={how.argK}>
        <ul className="arg-items">
          {how.arg.map((a, i) => (
            <li key={i}>
              <h3 className="h3"><Txt>{a.title}</Txt></h3>
              <p><Txt>{a.body}</Txt></p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
