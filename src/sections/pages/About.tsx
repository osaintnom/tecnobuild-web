'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';

/** Nosotros: ¿quiénes son? Hero, trayectoria 2004 → 2026, el grupo, equipo (3 grandes y 2 chicos) y oficinas. */
export function AboutBody() {
  const { t: { pages: { about: t, pendingPhoto } } } = useI18n();
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} />

      <Section id="trayectoria" tone="alt" title={t.timelineTitle}>
        <ol className="tl">
          {t.timeline.map((h, i) => (
            <li key={i}>
              <span className="tl-year"><Txt>{h.year}</Txt></span>
              <h3 className="h3"><Txt>{h.title}</Txt></h3>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="equipo" title={t.teamTitle} lead={t.teamLead} split>
        <ul className="team">
          {t.team.map((p) => (
            <li key={p.label} className={p.big ? 'big' : 'small'}>
              <div className="team-ph" role="img" aria-label={`${p.label}: ${pendingPhoto}`}>
                <span className="team-ini">{p.initials}</span>
                <span className="team-pend">{pendingPhoto}</span>
              </div>
              <h3 className="h3">{p.name}</h3>
              <p className="team-role"><Txt>{p.role}</Txt></p>
              <p><Txt>{p.body}</Txt></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="oficinas" tone="alt" title={t.officesTitle}>
        <ul className="oficinas">
          {t.offices.map((o) => (
            <li key={o.city}>
              <h3 className="h3">{o.city}</h3>
              <p className="ofi-role">{o.role}</p>
              <p><Txt>{o.body}</Txt></p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
