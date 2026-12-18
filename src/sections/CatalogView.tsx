'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { familyPath } from '@/i18n/config';
import { CATALOGO, COLOR_HEX, FAMILIAS, RUBROS, type Familia } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection } from '@/state/selection';
import { useAbrirRecorrido } from '@/state/RecorridoProvider';
import { ModelPreview } from '@/components/ModelPreview';
import { Txt } from '@/components/Txt';
import { Featured } from '@/components/Featured';
import './catalog.css';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const PAGE = 24;
const ALL_COLORS = Object.keys(COLOR_HEX).filter((c) => FAMILIAS.some((f) => f.colores.includes(c)));
const ALL_WIDTHS = [...new Set(FAMILIAS.flatMap((f) => f.muebles))].sort((a, b) => a - b);
/** Foco de TECNO.BUILD: vidrio y aluminio. Los demás rubros van juntos en «Otras terminaciones» (OTRAS). */
const FOCO = ['Aberturas', 'Barandas', 'Mamparas y herrajes de baño'];
const OTRAS = '__otras';
const RUBROS_FOCO = RUBROS.filter((r) => FOCO.includes(r));
const enRubro = (f: Familia, rubro?: string) => !rubro || (rubro === OTRAS ? !FOCO.includes(f.rubro) : f.rubro === rubro);

/**
 * Catálogo: una tarjeta por familia, primero vidrio y aluminio (barandas, aberturas, mamparas); lo demás, en «Otras terminaciones».
 * Cada tarjeta suma la familia a la selección con un clic (el modelo exacto se define después, en la nota o en la reunión);
 * tocar la tarjeta abre el recorrido para configurarla hasta un código TB exacto. Sin el edificio ni el «armalo paso a paso»
 * (decisión del usuario, 18/12/2026: los componentes quedan en el repo).
 */
export function CatalogView() {
  const { selection, filtro, setFiltro, upsert, remove } = useSelection();
  const { abrirFamilia } = useAbrirRecorrido();
  const [query, setQuery] = useState('');
  const [color, setColor] = useState('');
  const [ancho, setAncho] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const { t: { catalog: t, common }, cat: ct, locale } = useI18n();

  // Ordenadas por el nombre que se ve (en inglés, por el nombre traducido)
  const categorias = useMemo(() => [...new Set(FAMILIAS.filter((f) => enRubro(f, filtro.rubro) && (!filtro.ambiente || f.ambiente === filtro.ambiente)).map((f) => f.categoria))].sort((a, b) => ct.categoria(a).localeCompare(ct.categoria(b))), [filtro.rubro, filtro.ambiente, ct]);

  // Coincide por texto (en español y en el idioma activo) o por código; un código de modelo (TB-HN-AL03-60) encuentra su familia (TB-HN-AL03).
  const matches = (f: (typeof FAMILIAS)[number], q: string) => {
    if (!q || q.startsWith(norm(f.codigo))) return true;
    const tr = ct.fam(f);
    return norm(`${f.nombre} ${f.subtitulo ?? ''} ${f.codigo} ${f.categoria} ${f.rubro} ${tr.nombre} ${tr.subtitulo ?? ''} ${ct.categoria(f.categoria)} ${ct.rubro(f.rubro)}`).includes(q);
  };

  const results = useMemo(() => {
    const q = norm(query.trim());
    return FAMILIAS.filter((f) =>
      (!filtro.ambiente || f.ambiente === filtro.ambiente) &&
      enRubro(f, filtro.rubro) &&
      (!filtro.categoria || f.categoria === filtro.categoria) &&
      (!color || f.colores.includes(color)) &&
      (!ancho || f.muebles.includes(Number(ancho))) &&
      matches(f, q));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtro, color, ancho, query, ct]);

  // Si la búsqueda no da nada con los filtros puestos, cuántas hay en todo el catálogo
  const enTodo = useMemo(() => {
    const q = norm(query.trim());
    return q ? FAMILIAS.filter((f) => matches(f, q)).length : 0;
  }, [query]);

  useEffect(() => setLimit(PAGE), [filtro, color, ancho, query]);

  // ?cat=<categoría> (desde el edificio de quiénes somos): llega con esa categoría filtrada
  useEffect(() => {
    const catg = new URLSearchParams(location.search).get('cat');
    const f = catg ? FAMILIAS.find((x) => x.categoria === catg) : undefined;
    if (f) setFiltro({ rubro: f.rubro, categoria: f.categoria });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const countBy = (pred: (f: Familia) => boolean) => FAMILIAS.filter(pred).length;
  const inSel = (fam: string) => [...selection.values()].filter((s) => s.familia === fam).length;
  // Sumar con un clic: la familia entra a la selección con su código de familia; el modelo exacto se define después.
  const sumada = (f: Familia) => selection.has(f.codigo);
  function sumar(f: Familia) {
    if (sumada(f)) { remove(f.codigo); return; }
    upsert({ codigo: f.codigo, familia: f.codigo, nombre: ct.fam(f).nombre, detalle: '', ambiente: f.ambiente, nota: '' });
  }
  const verAncho = filtro.rubro === OTRAS && ALL_WIDTHS.length > 0;
  const anyFilter = filtro.ambiente || filtro.rubro || filtro.categoria || color || ancho || query;

  return (
    <section className="catalog" id="catalogo" data-tone="light">
      <div className="wrap cat-head">
        <Featured />
        <p className="lead">{t.lead}</p>
        {CATALOGO.prueba && <p className="b-note cat-prueba">{t.testData(CATALOGO.generado.split('-').reverse().join('/'))}</p>}
      </div>

      <div className="wrap cat-grid">
        <div className="cat-main" id="cat-results">
          <div className="cat-tools">
            <div className="cat-chips" role="group" aria-label={t.byTrade}>
              <button type="button" className="cat-chip" aria-pressed={!filtro.rubro} onClick={() => setFiltro({ ambiente: filtro.ambiente })}>
                {t.all}<small>{countBy((f) => !filtro.ambiente || f.ambiente === filtro.ambiente)}</small>
              </button>
              {RUBROS_FOCO.map((r) => (
                <button key={r} type="button" className="cat-chip" aria-pressed={filtro.rubro === r} onClick={() => setFiltro({ ambiente: filtro.ambiente, rubro: r })}>
                  {ct.rubro(r)}<small>{countBy((f) => f.rubro === r && (!filtro.ambiente || f.ambiente === filtro.ambiente))}</small>
                </button>
              ))}
              {RUBROS.length > RUBROS_FOCO.length && (
                <button type="button" className="cat-chip" aria-pressed={filtro.rubro === OTRAS} onClick={() => setFiltro({ ambiente: filtro.ambiente, rubro: OTRAS })}>
                  <Txt>{t.otherTrades}</Txt><small>{countBy((f) => !FOCO.includes(f.rubro) && (!filtro.ambiente || f.ambiente === filtro.ambiente))}</small>
                </button>
              )}
            </div>
            <div className={`cat-row${verAncho ? '' : ' sin-ancho'}`}>
              <label className="cat-sel">
                <span>{t.category}</span>
                <select value={filtro.categoria ?? ''} onChange={(e) => setFiltro({ ...filtro, categoria: e.target.value || undefined })}>
                  <option value="">{t.allF}</option>
                  {categorias.map((c) => <option key={c} value={c}>{ct.categoria(c)}</option>)}
                </select>
              </label>
              {verAncho && <label className="cat-sel">
                <span>{t.width}</span>
                <select value={ancho} onChange={(e) => setAncho(e.target.value)}>
                  <option value="">{t.all}</option>
                  {ALL_WIDTHS.map((w) => <option key={w} value={w}>{w} mm</option>)}
                </select>
              </label>}
              <label className="cat-search">
                <span>{t.search}</span>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPh} />
              </label>
            </div>
            <div className="cat-colors" role="group" aria-label={t.byColor}>
              {ALL_COLORS.map((c) => (
                <button key={c} type="button" className="cat-color" aria-pressed={color === c} title={ct.color(c)} aria-label={ct.color(c)} onClick={() => setColor(color === c ? '' : c)}>
                  <span style={{ background: COLOR_HEX[c] }} />
                </button>
              ))}
              {color && <span className="cat-color-name">{ct.color(color)}</span>}
            </div>
          </div>

          <div className="cat-meta">
            <span>{common.families(results.length)} · {common.models(results.reduce((n, f) => n + f.modelos, 0))} · {common.priceOnRequest}</span>
            {filtro.ambiente && <button type="button" className="cat-pill" onClick={() => setFiltro({ ...filtro, ambiente: undefined })}>{ct.amb(filtro.ambiente).nombre} ×</button>}
            {anyFilter && <button type="button" className="tbtn" onClick={() => { setFiltro({}); setColor(''); setAncho(''); setQuery(''); }}>{t.clear}</button>}
          </div>

          {results.length ? (
            <>
              <ul className="cat-cards">
                {results.slice(0, limit).map((f) => {
                  const k = inSel(f.codigo);
                  const tr = ct.fam(f);
                  return (
                    <li key={f.codigo}>
                      {/* Enlace a la página de la familia (buscadores, abrir en otra pestaña); el clic común abre el recorrido en esa familia. */}
                      <Link className={`pcard${k ? ' in' : ''}`} href={familyPath(locale, f.codigo)} prefetch={false}
                        onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; e.preventDefault(); abrirFamilia(f.codigo, null, 'tarjeta'); }}
>
                        <ModelPreview className="pcard-pv" familia={f} color={color || undefined} />
                        <span className="pcard-k">{ct.categoria(f.categoria)}</span>
                        <span className="pcard-nm">{tr.nombre}</span>
                        {tr.subtitulo && <span className="pcard-sub">{tr.subtitulo}</span>}
                        <span className="pcard-cd">{f.codigo} · {common.models(f.modelos)}{f.colores.length ? ` · ${common.colors(f.colores.length)}` : ''}</span>
                        {f.colores.length > 0 && (
                          <span className="pcard-sw" aria-hidden="true">{f.colores.slice(0, 6).map((c) => <i key={c} style={{ background: COLOR_HEX[c] ?? '#ccc' }} />)}</span>
                        )}
                        <span className="pcard-st">{k ? t.inQuote(k) : t.configure}</span>
                      </Link>
                      <button type="button" className={`pcard-add${sumada(f) ? ' on' : ''}`} aria-pressed={sumada(f)}
                        aria-label={t.addAria(tr.nombre)} onClick={() => sumar(f)}>
                        {sumada(f) ? <Txt>{t.added}</Txt> : <><span className="add-full"><Txt>{t.add}</Txt></span><span className="add-short"><Txt>{t.addShort}</Txt></span></>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {results.length > limit && (
                <div className="cat-more"><button type="button" className="btn btn-ghost" onClick={() => setLimit((l) => l + PAGE)}>{t.more(results.length - limit)}</button></div>
              )}
            </>
          ) : (
            <div className="cat-empty">
              {enTodo > 0 ? (
                <>
                  <p>{t.notInFilters(query.trim(), enTodo)}</p>
                  <button type="button" className="tbtn" onClick={() => { setFiltro({}); setColor(''); setAncho(''); }}>{t.searchAll}</button>
                </>
              ) : (
                <>
                  <p>{t.none}</p>
                  <button type="button" className="tbtn" onClick={() => { setFiltro({}); setColor(''); setAncho(''); setQuery(''); }}>{t.seeAll}</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

