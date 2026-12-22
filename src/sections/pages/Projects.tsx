'use client';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** Proyectos: ¿qué hicieron? Una ficha por cliente (logo, qué trajimos, año, texto) y las fotos de su obra en mosaico (la primera, grande; la cuarta, apaisada); sin fotos, la ficha va a todo el ancho y las cajas «Foto pendiente» se ven solo con ?revision=1. */
export function ProjectsBody() {
  const { t: { pages: { projects: t, pendingPhoto } } } = useI18n();
  return (
    <>
      <PageHero title={t.heroTitle} lead={t.heroLead} />
      <section className="sec sec-light" id="proyectos" data-tone="light">
        <div className="wrap">
          <ul className="proy-list">
            {t.items.map((p) => (
              <li className={p.fotos.length ? 'proy con-fotos' : 'proy sin-fotos'} key={p.name}>
                <div className="proy-info">
                  <a className="proy-logo" href={p.url} target="_blank" rel="noopener noreferrer">
                    <img src={publicUrl(p.logo)} alt={p.name} width={p.w} height={p.h} loading="lazy" />
                  </a>
                  <p className="proy-body"><Txt>{p.body}</Txt></p>
                </div>
                {p.fotos.length > 0 ? (
                  <ul className="proy-fotos hay" aria-label={p.name}>
                    {p.fotos.map((f) => (
                      <li key={f.src}><img src={publicUrl(f.src)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" /></li>
                    ))}
                  </ul>
                ) : (
                  <ul className="proy-fotos" aria-label={p.name}>
                    {[0, 1, 2, 3].map((n) => <li key={n}><span>{pendingPhoto}</span></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
