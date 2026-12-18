'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** Proyectos: ¿qué hicieron? Una ficha por cliente (logo, qué trajimos, año, texto) y 4 fotos de su obra, pendientes hasta que las pasen. */
export function ProjectsBody() {
  const { t: { pages: { projects: t, pendingPhoto }, home: { illustrative } } } = useI18n();
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} src={publicUrl('/fotos/ventana-fachada.jpg')} alt={t.heroAlt} label={illustrative} />
      <section className="sec sec-light" id="proyectos" data-tone="light">
        <div className="wrap">
          <ul className="proy-list">
            {t.items.map((p) => (
              <li className="proy" key={p.name}>
                <div className="proy-info">
                  <a className="proy-logo" href={p.url} target="_blank" rel="noopener noreferrer">
                    <img src={publicUrl(p.logo)} alt={p.name} width={p.w} height={p.h} loading="lazy" />
                  </a>
                  <p className="proy-what"><Txt>{p.what}</Txt></p>
                  <p className="logo-cli-anio">{p.year}</p>
                  <p className="proy-body"><Txt>{p.body}</Txt></p>
                </div>
                <ul className="proy-fotos" aria-label={p.name}>
                  {[0, 1, 2, 3].map((n) => <li key={n}><span>{pendingPhoto}</span></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
