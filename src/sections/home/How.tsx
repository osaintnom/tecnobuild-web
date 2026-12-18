'use client';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { esPend } from '@/content/pendiente';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * 3 · ¿Cómo lo hacen? Un solo bloque: arriba el recorrido a todo el ancho (fábrica → Shenzhen → mar → obra),
 * abajo un cuadro de dos columnas: China (los pasos) y Argentina.
 */
export function How() {
  const { t: { home: { how: t, illustrative } } } = useI18n();
  // La columna Argentina no se publica mientras sus hechos estén sin confirmar (todo marcador): el bloque no deja huecos.
  const showArg = t.arg.some((a) => !esPend(a.title));
  return (
    <Section id="como" tone="alt" title={t.title} lead={t.lead}>
      <figure className="ruta" role="img" aria-label={t.routeAria}>
        <img src={publicUrl('/fotos/logistica.jpg')} alt="" loading="lazy" decoding="async" />
        <div className="ruta-sombra" aria-hidden="true" />
        <ol className="ruta-paradas">
          {t.steps.map((p, i) => (
            <li key={i}>
              <span className="rs-dot" aria-hidden="true" />
              <span className="rs-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="rs-place"><Txt>{p}</Txt></span>
            </li>
          ))}
        </ol>
        <figcaption>{illustrative}</figcaption>
      </figure>

      <div className={`duo${showArg ? '' : ' solo'}`}>
        <article className="duo-col">
          <Foto src={publicUrl('/fotos/taller-corte.jpg')} alt={t.photoChina} label={illustrative} ratio="16 / 9" />
          <h3 className="duo-k"><Txt>{t.chinaK}</Txt></h3>
          <ol className="steps">
            {t.china.map((s, i) => (
              <li key={i}>
                <span className="st-n" aria-hidden="true">{i + 1}</span>
                <div><b><Txt>{s.title}</Txt></b> <span><Txt>{s.body}</Txt></span></div>
              </li>
            ))}
          </ol>
        </article>
        {showArg && <article className="duo-col">
          <Foto src={publicUrl('/fotos/obra-2.jpg')} alt={t.photoArg} label={illustrative} ratio="16 / 9" pos="center 45%" />
          <h3 className="duo-k"><Txt>{t.argK}</Txt></h3>
          <ul className="steps">
            {t.arg.map((s, i) => (
              <li key={i}>
                <span className="st-n st-dot" aria-hidden="true" />
                <div><b><Txt>{s.title}</Txt></b> <span><Txt>{s.body}</Txt></span></div>
              </li>
            ))}
          </ul>
        </article>}
      </div>
    </Section>
  );
}
