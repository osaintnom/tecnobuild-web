'use client';
import { useEffect, useRef, useState } from 'react';
import { COLOR_HEX, describir, famById } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { buscarBases, dims, disponible, opcionesDe, type Sub } from '@/lib/combinaciones';
import { useSelection, type SelItem } from '@/state/selection';
import { useRecorrido } from '@/state/RecorridoProvider';
import type { Vista } from '@/state/recorrido';
import { ModelPreview } from '../ModelPreview';
import { useArmado } from './useArmado';

export type Agregar = (item: SelItem, boton: HTMLButtonElement, origen: HTMLElement | null) => void;

/**
 * Una familia dentro del recorrido: un subpaso por vez (medida, niveles, color, variante) y al final
 * la confirmación con «Agregar a mi cotización». Las opciones son botones (no radios): con radios, las
 * flechas del teclado cambiarían la opción y avanzarían de subpaso sin querer.
 */
export function PasoFamilia({ vista, agregar }: { vista: Extract<Vista, { k: 'familia' }>; agregar: Agregar }) {
  const { enviar } = useRecorrido();
  const { selection } = useSelection();
  const { t: { recorrido: t, common }, cat: ct } = useI18n();
  const fam = famById[vista.familia];
  const famTr = ct.fam(fam);
  const a = useArmado(vista.familia, vista.codigo);
  const [query, setQuery] = useState('');
  const pvRef = useRef<HTMLDivElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const subRef = useRef<HTMLHeadingElement>(null);
  const movido = useRef(false);
  const model = a.model;

  // Al avanzar o volver de subpaso, el foco va a la pregunta nueva (no al cargar).
  useEffect(() => {
    if (!movido.current) return;
    movido.current = false;
    subRef.current?.focus();
  }, [a.sub]);
  const mover = <A extends unknown[]>(fn: (...x: A) => void) => (...x: A) => { movido.current = true; fn(...x); };
  const irSub = mover(a.irSub), elegirBase = mover(a.elegirBase), elegirAttr = mover(a.elegirAttr);

  function onAgregar() {
    if (!model || !addRef.current) return;
    agregar({
      codigo: model.codigo, familia: fam.codigo, nombre: famTr.nombre, detalle: resumen,
      ambiente: fam.ambiente, nota: a.nota.trim(),
    }, addRef.current, pvRef.current);
  }

  const i = a.subpasos.indexOf(a.sub);
  const opcion = a.sub !== 'base' && a.sub !== 'confirmar' ? opcionesDe(a.variantes).find((o) => o.a === a.sub) : undefined;
  const bases = buscarBases(a.bases, query);
  const resumen = model ? describir(model, common.levels, ct.color) : '';

  return (
    <>
      {!vista.solo && <button type="button" className="tbtn rc-volver" onClick={() => enviar({ t: 'volverAPaso' })}>{t.volverA(t.pasos[vista.paso])}</button>}
      <div className="rc-fam-hd">
        <div ref={pvRef}><ModelPreview className="pv rc-pv" familia={{ ...fam, nombre: famTr.nombre }} color={model?.color} /></div>
        <div className="cfg-name">
          <h2 tabIndex={-1} data-titulo>{famTr.nombre}</h2>
          {model && <p>{t.code} <b>{model.codigo}</b>{dims(model) && <> · {dims(model)}</>}</p>}
        </div>
      </div>

      {a.error && <p className="err">{t.loadError}</p>}
      {!a.modelos && !a.error && <p className="sum-empty">{t.loading}</p>}

      {a.modelos && (
        <>
          {a.subpasos.length > 1 && (
            <ol className="rc-puntos" aria-label={t.puntosAria}>
              {a.subpasos.map((x: Sub, k) => (
                <li key={x}>
                  <button type="button" className={k < i ? 'hecho' : k === i ? 'actual' : undefined} disabled={k > i}
                    aria-current={k === i ? 'step' : undefined} aria-label={t.puntoAria(k + 1, a.subpasos.length, t.subpasos[x])}
                    onClick={() => irSub(x)}><span /></button>
                </li>
              ))}
            </ol>
          )}

          <section className="rc-sub" key={a.sub}>
            <h3 ref={subRef} tabIndex={-1}>{t.preguntas[a.sub]}</h3>

            {a.sub === 'base' && (
              <>
                {a.bases.length > 8 && (
                  <input className="cfg-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPh} aria-label={t.searchAria} />
                )}
                <div className="mlist">
                  {bases.map(([b, ms]) => (
                    <button type="button" className="o" key={b} aria-pressed={b === a.base} onClick={() => elegirBase(b)}>
                      <span className="seg">
                        <span className="seg-main">{ms[0].medida ?? ms[0].detalle ?? b}{ms[0].modelo && <em> · {ms[0].modelo}</em>}</span>
                        {ms[0].medida && ms[0].detalle && <span className="seg-sub">{ms[0].detalle}</span>}
                        <small>{b}{ms.length > 1 ? ` · ${t.variants(ms.length)}` : ''}</small>
                      </span>
                    </button>
                  ))}
                  {!bases.length && <p className="sum-empty">{t.noMatch(query)}</p>}
                </div>
              </>
            )}

            {opcion && (
              <div className="opts">
                {opcion.vals.map((v) => {
                  const on = a.pick[opcion.a] === v, off = !on && !disponible(a.variantes, a.pick, opcion.a, v);
                  return opcion.a === 'color' && COLOR_HEX[v] ? (
                    <button type="button" className={`o${off ? ' off' : ''}`} key={v} aria-pressed={on} aria-label={ct.color(v)} title={ct.color(v)} onClick={() => elegirAttr(opcion.a, v)}>
                      <span className="sw" style={{ background: COLOR_HEX[v] }} />
                    </button>
                  ) : (
                    <button type="button" className={`o${off ? ' off' : ''}`} key={v} aria-pressed={on} onClick={() => elegirAttr(opcion.a, v)}>
                      <span className="seg">{opcion.a === 'niveles' ? common.levels(v) : opcion.a === 'color' ? ct.color(v) : v}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {a.sub === 'confirmar' && model && (
              <div className="rc-conf">
                {resumen && <p className="rc-resumen">{resumen}</p>}
                {famTr.descripcion && <p className="cfg-desc">{famTr.descripcion}</p>}
                {model.materiales && <p className="cfg-mat"><b>{t.materials}</b> {model.materiales}</p>}
                <span className="price">{common.priceOnRequest}</span>
                {/* La nota va dentro de la fila fija: si no, el botón la tapa cuando el cuerpo tiene scroll. */}
                <div className="rc-add-row">
                  <details className="rc-nota" open={!!a.notaInicial}>
                    <summary>{t.nota}</summary>
                    <textarea className="nota" aria-label={t.nota} placeholder={t.notaPh} value={a.nota} onChange={(e) => a.setNota(e.target.value)} />
                  </details>
                  <button type="button" className="btn btn-primary rc-add" ref={addRef} onClick={onAgregar}>
                    <span className="rc-add-lbl">{selection.has(model.codigo) ? t.update : t.add}</span>
                    <svg className="rc-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </button>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}
