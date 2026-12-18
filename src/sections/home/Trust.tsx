'use client';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { CtaReunion } from '@/components/CtaReunion';
import { CalidadCosto } from '@/components/grafico/CalidadCosto';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

/** 4 · ¿Por qué confiar? Primero el esquema calidad/costo (sin cifras), después el respaldo del grupo y los clientes reales (con enlace). Un «Para saber más» por tema. */
export function Trust() {
  const { t: { home: { trust: t, more } }, href } = useI18n();
  return (
    <Section id="confianza" title={t.title} lead={t.lead} split>
      {/* Esquema calidad/costo sobre el fondo de la página (sin caja), con el llamado debajo del título, en la misma columna */}
      <div className="panel-cc">
        <div className="cc-head">
          <p className="cc-legend"><Txt>{t.chart.legend}</Txt></p>
          <CtaReunion block="trust" />
        </div>
        <CalidadCosto />
      </div>
      <div className="trust">
        <div className="trust-col">
          <p className="trust-group">{t.group}</p>
          <p className="more"><Link className="link" href={href('about')}><Txt>{more.about}</Txt></Link></p>
        </div>
        <div className="trust-col">
          <p className="trust-k"><Txt>{t.clientsK}</Txt></p>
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
          <p className="more"><Link className="link" href={href('projects')}><Txt>{more.projects}</Txt></Link></p>
        </div>
      </div>
    </Section>
  );
}
