'use client';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** 4 · ¿Por qué confiar? Respaldo del grupo, clientes reales (con enlace) y, en P2, el gráfico calidad/costo. */
/** Esquema sin cifras: el punto que buscamos es el de más calidad con menos costo (arriba a la izquierda). */
function Chart() {
  const { t: { home: { trust: { chart: c } } } } = useI18n();
  return (
    <figure className="chart">
      <svg viewBox="0 0 420 260" role="img" aria-label={c.aria}>
        <rect x="52" y="20" width="150" height="100" className="ch-zone" />
        <path d="M52 20V220H400" className="ch-axis" fill="none" />
        <path d="M52 220L52 14M46 22L52 12L58 22M392 214L402 220L392 226" className="ch-axis" fill="none" />
        <path d="M300 170C240 150 190 110 140 74" className="ch-way" fill="none" />
        <circle cx="126" cy="64" r="9" className="ch-dot" />
        <text x="228" y="246" className="ch-txt" textAnchor="middle">{c.x.replace('[PROPUESTA] ', '')}</text>
        <text x="14" y="120" className="ch-txt" textAnchor="middle" transform="rotate(-90 14 120)">{c.y.replace('[PROPUESTA] ', '')}</text>
      </svg>
      <figcaption><Txt>{c.legend}</Txt></figcaption>
    </figure>
  );
}

export function Trust() {
  const { t: { home: { trust: t } } } = useI18n();
  return (
    <Section id="confianza" title={t.title} lead={t.lead} split>
      <div className="trust">
        <p className="trust-group">{t.group}</p>
        <ul className="logos">
          {t.clients.map((c) => (
            <li key={c.name}>
              <a className="logo-cli" href={c.url} target="_blank" rel="noopener noreferrer">
                <img src={publicUrl(c.logo)} alt={c.name} width={c.w} height={c.h} loading="lazy" />
                <span className="logo-cli-que"><Txt>{c.what}</Txt></span>
                <span className="logo-cli-anio">{c.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Chart />
    </Section>
  );
}
