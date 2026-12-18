'use client';
import { useI18n } from '@/i18n/I18nProvider';
import { Txt } from '@/components/Txt';
import { HeroEdificio } from '@/components/edificio/HeroEdificio';
import { publicUrl } from '@/content/catalog';

/** 1 · ¿Qué hacen? Foto real de fondo, título, frase y el único llamado: agendar una reunión. */
export function Hero() {
  const { t: { hero, home: t } } = useI18n();
  return (
    <section className="sec-hero tone-dark" id="top" data-tone="dark">
      <img className="sh-bg" src={publicUrl('/fotos/obra-2.jpg')} alt={t.heroAlt} fetchPriority="high" decoding="async" />
      <div className="sh-shade" aria-hidden="true" />
      <div className="wrap sh-in sh-split">
        <div className="sh-text">
          <h1 className="sh-title">{hero.title.join(' ')}</h1>
          <div className="sh-line" aria-hidden="true" />
          <p className="sh-lead"><Txt>{hero.lead}</Txt></p>
          <div className="sh-cta"><a className="btn btn-primary" href="#reunion"><Txt>{t.meeting.send}</Txt></a></div>
        </div>
        <div className="sh-building"><HeroEdificio /></div>
      </div>
      <p className="sh-tag">{t.illustrative}</p>
    </section>
  );
}
