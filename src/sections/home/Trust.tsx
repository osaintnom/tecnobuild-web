'use client';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** 4 · ¿Por qué confiar? Respaldo del grupo, clientes reales (con enlace) y, en P2, el gráfico calidad/costo. */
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
      <p className="trust-chart"><Txt>{t.chart}</Txt></p>
    </Section>
  );
}
