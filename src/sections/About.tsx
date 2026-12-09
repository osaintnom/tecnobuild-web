'use client';
import { useEffect, useRef, useState } from 'react';
import { useAutoCarousel } from '@/lib/carousel';
import { useI18n } from '@/i18n/I18nProvider';

/** Quiénes somos: qué hacemos, quién nos respalda y dónde estamos. Textos en el diccionario (about). */
export function About() {
  const { t: { about: t, offices } } = useI18n();
  const PILLARS = t.pillars;
  const PLACES = offices;
  const row = useRef<HTMLOListElement>(null);
  const loop = useAutoCarousel(row, 700, 6);
  // Pantallas anchas: los tres pasos están a la vista y solo avanza la línea naranja de arriba.
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.5), { threshold: [0, 0.5] });
    io.observe(row.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section className="about tone-dark" id="quienes" data-tone="dark" data-ch="quienes">
      <div className="wrap">
        <div className="ab-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2 rv">{t.title}</h2>
          <p className="lead">{t.lead}</p>
        </div>

        <ol className="ab-pillars" ref={row}>
          {(loop ? [...PILLARS, ...PILLARS] : PILLARS).map((p, j) => {
            const i = j % PILLARS.length;
            return (
            <li
              key={j}
              data-slide={i}
              aria-hidden={j >= PILLARS.length || undefined}
              className={!loop && seen && step === i ? 'on' : undefined}
              onAnimationEnd={() => setStep((i + 1) % PILLARS.length)}
            >
              <p className="ab-k"><b>{String(i + 1).padStart(2, '0')}</b> {p.k}</p>
              <h3 className="h3">{p.title}</h3>
              <p>{p.body}</p>
            </li>
            );
          })}
        </ol>

        <ul className="ab-places" aria-label={t.placesAria}>
          {PLACES.map((p) => (
            <li key={p.city}>
              <span className="ab-city">{p.city}</span>
              <span className="ab-role">{p.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
