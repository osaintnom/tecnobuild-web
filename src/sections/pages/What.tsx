'use client';
import { PageHero } from '@/components/PageHero';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { ArgColumn, ChinaColumn } from '@/sections/home/How';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** Qué hacemos: ¿cómo es el proceso? Hero, mapa del recorrido, las 7 etapas con foto, China y Argentina, e instalación opcional. */
export function WhatBody() {
  const { t: { pages: { what: t }, home: { illustrative, how } } } = useI18n();
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} src={publicUrl('/fotos/logistica.jpg')} alt={t.heroAlt} label={illustrative} />

      <Section id="mapa" tone="dark" title={t.mapTitle}>
        <div className="panel-mapa"><Mapa roles={how.map.roles} aria={how.map.aria} listAria={how.map.listAria} /></div>
      </Section>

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

      <Section id="china" tone="alt" title={t.columnsTitle}>
        <div className="duo"><ChinaColumn /><ArgColumn /></div>
      </Section>

      <Section id="instalacion" title={t.installTitle} lead={t.installBody} split>
        <Foto src={publicUrl('/fotos/baranda-balcon.jpg')} alt={t.installAlt} label={illustrative} ratio="21 / 9" pos="center 40%" />
      </Section>
    </>
  );
}
