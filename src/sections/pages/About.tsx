'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { useI18n } from '@/i18n/I18nProvider';

/** Nosotros: ¿quiénes son? Hero, trayectoria y el equipo en el mapa (China y Buenos Aires, con la oficina de cada lado). */
export function AboutBody() {
  const { t: { pages: { about: t, pendingPhoto }, home: { how, route } } } = useI18n();
  const china = t.team.filter((p) => p.lado === 'china');
  const ba = t.team.filter((p) => p.lado === 'ba');
  const LADOS = [
    { k: 'china', lugar: route.from, oficina: t.offices[0], gente: china },
    { k: 'ba', lugar: route.to, oficina: t.offices[1], gente: ba },
  ];
  // Avatares chicos sobre el mapa: iniciales (o la foto, cuando la haya). «Foto pendiente» solo en modo revisión.
  const Avatares = ({ gente }: { gente: typeof t.team }) => (
    <ul className="mp-avatares">
      {gente.map((p) => (
        <li key={p.label}>
          <span className="mp-av" role="img" aria-label={`${p.label}: ${pendingPhoto}`}>{p.initials}</span>
          <span className="mp-av-n" aria-hidden="true">{p.name.split(' ')[0]}</span>
        </li>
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
        {/* El equipo en el mapa (pedido del usuario, 18/12/2026): cada avatar en su punta, una sola vez; debajo, quién es quién
            agrupado por lado, con la oficina de cada lado (reemplaza al bloque «Nuestras oficinas»). */}
        <div className="panel-mapa tone-dark team-mapa">
          <Mapa roles={how.map.roles} aria={t.mapAria} listAria={how.map.listAria} marcas={[
            { city: 'Hong Kong', lado: 'abajo-izq', node: <Avatares gente={china} /> },
            { city: 'Buenos Aires', lado: 'arriba', node: <Avatares gente={ba} /> },
          ]} />
        </div>
        <div className="team-lados">
          {LADOS.map(({ k, lugar, oficina, gente }) => (
            <div className="team-lado" key={k}>
              <h3 className="h3">{lugar}</h3>
              {oficina && <p className="team-ofi"><b>{oficina.role}.</b> <Txt>{oficina.body}</Txt></p>}
              <ul className="team">
                {gente.map((p) => (
                  <li key={p.label}>
                    {/* Con el mapa en vista compacta (mobile) el avatar va acá y no sobre el mapa: siempre una sola vez */}
                    <span className="mp-av team-av" aria-hidden="true">{p.initials}</span>
                    <h4 className="team-nm">{p.name}</h4>
                    <p className="team-role"><Txt>{p.role}</Txt></p>
                    <p><Txt>{p.body}</Txt></p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
