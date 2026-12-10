'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FEATURED, type FeaturedIcon } from '@/content/destacados';
import { famById, publicUrl } from '@/content/catalog';
import { familyPath } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';
import { useAbrirRecorrido } from '@/state/RecorridoProvider';
import { scrollToId } from '@/lib/smooth';
import { prefersReduced } from '@/lib/motion';
import './featured.css';

const ICONS: Record<FeaturedIcon, React.ReactNode> = {
  tilt: <><path d="M5 3h14v18H5z" /><path d="M5 3l3 18M19 3l-3 18" /></>,
  proj: <><path d="M5 3h14v18H5z" /><path d="M5 3l2 14h10l2-14" strokeDasharray="2.5 2" /></>,
  glass: <path d="M7 3v18M12 3v18M17 3v18" />,
  seal: <><rect x="4" y="4" width="16" height="16" rx="1" /><rect x="7.5" y="7.5" width="9" height="9" rx="2.5" strokeDasharray="2 2" /></>,
  slim: <><path d="M4 3h16v18H4z" /><path d="M12 3v18" /></>,
  blind: <><path d="M4 3h16v18H4z" /><path d="M4 7h16M4 11h16" /></>,
};

const Icon = ({ k }: { k: FeaturedIcon }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k]}</svg>
);

/**
 * Encabezado del catálogo con destacados (estilo vitrina): el título del catálogo y el producto en un solo
 * bloque de estudio. Rota cada 5 s (la línea naranja de la pestaña marca el tiempo); se pausa al pasar el
 * mouse o con el foco adentro, y queda quieto con «reducir movimiento». El botón abre el recorrido en esa familia
 * si ya está en el catálogo; si no, lleva al pedido con el modelo nombrado.
 */
export function Featured() {
  const { t: { catalog: tc, featured: t }, locale } = useI18n();
  const { abrirFamilia } = useAbrirRecorrido();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const n = FEATURED.length;

  useEffect(() => setStill(prefersReduced()), []);
  const next = useCallback(() => { if (!still) setI((v) => (v + 1) % n); }, [still, n]);

  function quote(codigo: string, modelo: string, nombre: string) {
    if (famById[codigo]) { abrirFamilia(codigo, modelo, 'destacado'); return; }
    const msg = document.getElementById('q-msg') as HTMLTextAreaElement | null;
    if (msg && !msg.value.trim()) msg.value = t.ask(nombre, modelo);
    scrollToId('cotizar');
    setTimeout(() => msg?.focus({ preventScroll: true }), 900);
  }

  return (
    <section ref={ref} className={`feat${paused ? ' paused' : ''}${still ? ' still' : ''}`} aria-roledescription="carousel" aria-label={t.aria}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setPaused(false); }}>
      <div className="feat-left">
          <p className="eyebrow">{tc.eyebrow}</p>
          <h1>{tc.title}</h1>
          <div className="feat-slides">
            {FEATURED.map((f, k) => {
              const it = t.items[f.codigo];
              const nombre = it.title.join('').trim();
              const enCatalogo = !!famById[f.codigo];
              return (
                <div key={f.codigo} className={`feat-sl${k === i ? ' on' : ''}`} role="group" aria-roledescription="slide" aria-label={t.slide(k + 1, n)} aria-hidden={k !== i}>
                  <p className="feat-kind"><span>{String(k + 1).padStart(2, '0')}</span>{it.kind}</p>
                  <h2>{it.title[0]}<span className="feat-u">{it.title[1]}</span></h2>
                  <p className="feat-lead">{it.lead} <span className="feat-code">{f.codigo}</span></p>
                  <ul className="feat-attrs">
                    {it.attrs.map((a, j) => <li key={a}><Icon k={f.icons[j]} /><span>{a}</span></li>)}
                  </ul>
                  <div className="feat-cta">
                    <button type="button" className="btn btn-primary" tabIndex={k === i ? 0 : -1} onClick={() => quote(f.codigo, f.modelo, nombre)}>{t.quote}</button>
                    {enCatalogo && <Link className="btn-text" href={familyPath(locale, f.codigo)} tabIndex={k === i ? 0 : -1} prefetch={false}>{t.sheet} <span aria-hidden="true">→</span></Link>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="feat-stage" aria-hidden="true">
          {FEATURED.map((f, k) => (
            <div key={f.codigo} className={`feat-p${k === i ? ' on' : ''}`} style={{ '--alto': `${f.alto}%`, '--ratio': f.ratio } as React.CSSProperties}>
              <img src={publicUrl(f.img)} alt="" width={Math.round(900 * f.ratio)} height={900} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
              <i />
            </div>
          ))}
        </div>
        <div className="feat-tabs" role="group" aria-label={t.aria}>
          {FEATURED.map((f, k) => (
            <button key={f.codigo} type="button" className="feat-tab" aria-pressed={k === i} onClick={() => setI(k)}>
              <b>{String(k + 1).padStart(2, '0')}</b>{t.items[f.codigo].tab}
              <i onAnimationEnd={k === i ? next : undefined} />
            </button>
          ))}
        </div>
    </section>
  );
}
