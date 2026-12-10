'use client';
import { useEffect, useMemo, useRef } from 'react';
import { famById } from '@/content/catalog';
import { PASOS_DE, pasoDeFamilia, type PasoId } from '@/content/pasos';
import { useI18n } from '@/i18n/I18nProvider';
import { prefersReduced } from '@/lib/motion';
import { previewSVG } from '@/lib/preview';
import { useSelection } from '@/state/selection';
import { useRecorrido } from '@/state/RecorridoProvider';
import { pasoActual } from '@/state/recorrido';
import { ModelPreview } from '../ModelPreview';

/** Mapa horizontal de los pasos del recorrido. Siempre se puede tocar cualquier paso. */
export function MapaPasos() {
  const { s, enviar } = useRecorrido();
  const { selection } = useSelection();
  const { t: { recorrido: t } } = useI18n();
  const olRef = useRef<HTMLOListElement>(null);
  const pasos = PASOS_DE[s.rec];
  const actual = pasoActual(s.vista);

  // Última familia elegida en cada paso: su foto o dibujo va en el nodo.
  const ultima = useMemo(() => {
    const m = new Map<PasoId, string>();
    for (const it of selection.values()) { const p = pasoDeFamilia(it.familia); if (p) m.set(p, it.familia); }
    return m;
  }, [selection]);

  // El paso actual queda centrado (en mobile el mapa se desliza). Sin scrollIntoView: movería la hoja en vertical.
  useEffect(() => {
    const ol = olRef.current, li = ol?.querySelector<HTMLElement>(`[data-paso="${actual}"]`);
    if (ol && li) ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: prefersReduced() ? 'auto' : 'smooth' });
  }, [actual, s.rec]);

  return (
    <nav className="rc-mapa" aria-label={t.mapaAria[s.rec]}>
      <ol ref={olRef}>
        {pasos.map((p, i) => {
          const fam = ultima.get(p.id);
          const f = fam ? famById[fam] : undefined;
          const esActual = p.id === actual;
          const estado = [esActual && t.estados.actual, f ? t.estados.elegido : t.estados.vacio].filter(Boolean).join(', ');
          return (
            <li key={p.id} data-paso={p.id}>
              <button type="button" className={`rc-nodo${f ? ' hecho' : ''}`} aria-current={esActual ? 'step' : undefined}
                aria-label={t.nodoAria(i + 1, pasos.length, t.pasos[p.id], estado)} onClick={() => enviar({ t: 'irPaso', paso: p.id })}>
                <span className="rc-nodo-c">
                  {/* El SVG sale de datos del catálogo, nunca de texto ingresado por el usuario. */}
                  {f ? <ModelPreview className="rc-nodo-pv" familia={f} /> : <span className="rc-nodo-pv" dangerouslySetInnerHTML={{ __html: previewSVG(p.dibujo) }} />}
                  {f && <svg className="rc-nodo-ok" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.5l2.6 2.6L12 5.6" /></svg>}
                </span>
                <span className="rc-nodo-n" aria-hidden="true">{t.pasos[p.id]}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
