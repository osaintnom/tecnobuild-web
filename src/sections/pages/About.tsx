'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { useI18n } from '@/i18n/I18nProvider';

/** Nosotros: ¿quiénes son? Hero, trayectoria 2004 → 2026, el grupo, equipo (3 grandes y 2 chicos) y oficinas. */
export function AboutBody() {
  const { t: { pages: { about: t, pendingPhoto }, home: { how } } } = useI18n();
  // Avatares chicos sobre el mapa (iniciales; la foto cuando la haya). Decorativos: el equipo completo está arriba.
  const Avatares = ({ gente }: { gente: typeof t.team }) => (
    <ul className="mp-avatares" aria-hidden="true">
      {gente.map((p) => (
        <li key={p.label}><span className="mp-av">{p.initials}</span><span className="mp-av-n">{p.name.split(' ')[0]}</span></li>
      ))}
    </ul>
  );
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
        {/* Cierre de «El equipo» (pedido del usuario, 18/12/2026): el mapa con avatares chicos en cada punta (China: David y
            Jerry; Buenos Aires: Axel, Olivier y Facundo, confirmado por el usuario), la frase de Negocio y, como continuación
            del mapa, las dos oficinas (ya no es un bloque aparte). */}
        <div className="team-mapa tone-dark">
          <Mapa roles={how.map.roles} aria={t.mapAria} listAria={how.map.listAria} marcas={[
            { city: 'Hong Kong', lado: 'arriba-izq', node: <Avatares gente={t.team.filter((p) => p.lado === 'china')} /> },
            { city: 'Buenos Aires', lado: 'arriba-der', node: <Avatares gente={t.team.filter((p) => p.lado === 'ba')} /> },
          ]} />
          <p className="team-mapa-k"><Txt>{t.mapClose}</Txt></p>
          <ul className="oficinas">
            {t.offices.map((o) => (
              <li key={o.city}>
                <h3 className="h3">{o.city}</h3>
                <p className="ofi-role">{o.role}</p>
                <p><Txt>{o.body}</Txt></p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

    </>
  );
}
