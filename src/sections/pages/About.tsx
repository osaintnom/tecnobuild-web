'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Mapa } from '@/components/mapa/Mapa';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** Nosotros: ¿quiénes son? Hero, trayectoria (2004 → Eurocase → T-GO → 2026), el equipo en círculos y, de cierre, el mapa con las oficinas. */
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

      {/* Trayectoria: línea de tiempo con los hitos en orden; los del medio sin año y con lugar para su logo (por ahora, el nombre) */}
      <Section id="trayectoria" className="sec-tl" title={t.timelineTitle} lead={t.timelineLead}>
        <ol className="tl">
          {t.timeline.map((h, i) => (
            <li key={i} className={h.year ? 'tl-hito' : 'tl-marca'}>
              <span className="tl-dot" aria-hidden="true" />
              {h.year
                ? <span className="tl-year">{h.year}</span>
                : <span className="tl-logo">{(() => {
                    const marca = h.logo ? <img src={publicUrl(h.logo)} alt={h.name} loading="lazy" /> : h.name;
                    return h.url ? <a href={h.url} target="_blank" rel="noopener noreferrer">{marca}</a> : marca;
                  })()}</span>}
              <div className="tl-tx">
                {h.title && <p className="tl-t"><Txt>{h.title}</Txt></p>}
                <p className="tl-b"><Txt>{h.body}</Txt></p>
              </div>
            </li>
          ))}
        </ol>
        <p className="tl-cifras"><Txt>{t.timelineFigures}</Txt></p>
      </Section>

      {/* Por qué nació TECNO.BUILD (pedido del usuario, 18/12/2026): texto a un lado y foto al otro, a todo el ancho */}
      <section className="why tone-dark" id="por-que" data-tone="dark">
        <div className="why-tx">
          <h2 className="h2"><Txt>{t.whyTitle}</Txt></h2>
          <ol className="why-list">
            {t.why.map((w, i) => (
              <li key={i}>
                <h3 className="h3"><Txt>{w.title}</Txt></h3>
                <p><Txt>{w.body}</Txt></p>
              </li>
            ))}
          </ol>
        </div>
        <div className="why-ph">
          <img src={publicUrl('/fotos/ventana-abierta.jpg')} alt={t.whyAlt} loading="lazy" decoding="async" />
        </div>
      </section>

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
        {/* Cierre de «El equipo» (pedido del usuario, 18/12/2026): el mapa con avatares chicos en cada punta (David y Jerry en
            Shenzhen, no en Hong Kong, que es solo la oficina de búsqueda de fábricas y no lleva personas; Axel, Olivier y Facundo
            en Buenos Aires), la frase de Negocio y, como continuación del mapa, las dos oficinas (ya no es un bloque aparte). */}
        <div className="team-mapa tone-dark">
          <Mapa roles={how.map.roles} aria={t.mapAria} listAria={how.map.listAria} marcas={[
            { city: 'Shenzhen', lado: 'abajo-izq', node: <Avatares gente={t.team.filter((p) => p.lado === 'china')} /> },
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
