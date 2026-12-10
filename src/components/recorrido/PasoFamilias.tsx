'use client';
import { categoriasDelPaso, familiasDelPaso } from '@/content/pasos';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection } from '@/state/selection';
import { useRecorrido } from '@/state/RecorridoProvider';
import type { Vista } from '@/state/recorrido';
import { ModelPreview } from '../ModelPreview';

/** Un paso: las familias que lo resuelven, con chips por categoría si agrupa varias. */
export function PasoFamilias({ vista }: { vista: Extract<Vista, { k: 'paso' }> }) {
  const { enviar } = useRecorrido();
  const { selection } = useSelection();
  const { t: { recorrido: t, common }, cat: ct } = useI18n();
  const cats = categoriasDelPaso(vista.paso);
  const fams = familiasDelPaso(vista.paso).filter((f) => !vista.chip || f.categoria === vista.chip);
  const enSel = (fam: string) => [...selection.values()].filter((s) => s.familia === fam).length;

  return (
    <>
      <header className="rc-tit">
        <h2 tabIndex={-1} data-titulo>{t.pasos[vista.paso]}</h2>
        <p>{t.elegiFamilia}</p>
      </header>
      {cats.length > 1 && (
        <div className="rc-chips" role="group" aria-label={t.chipsAria}>
          <button type="button" className="cat-chip" aria-pressed={!vista.chip} onClick={() => enviar({ t: 'chip', chip: null })}>{t.todas}</button>
          {cats.map((c) => (
            <button key={c} type="button" className="cat-chip" aria-pressed={vista.chip === c} onClick={() => enviar({ t: 'chip', chip: c })}>{ct.categoria(c)}</button>
          ))}
        </div>
      )}
      <ul className="rc-fams">
        {fams.map((f) => {
          const k = enSel(f.codigo);
          const tr = ct.fam(f);
          return (
            <li key={f.codigo}>
              <button type="button" className={`pcard${k ? ' in' : ''}`} onClick={() => enviar({ t: 'elegirFamilia', familia: f.codigo })}>
                <ModelPreview className="pcard-pv" familia={{ ...f, nombre: tr.nombre }} />
                <span className="pcard-k">{ct.categoria(f.categoria)}</span>
                <span className="pcard-nm">{tr.nombre}</span>
                {tr.subtitulo && <span className="pcard-sub">{tr.subtitulo}</span>}
                <span className="pcard-cd">{f.codigo} · {common.models(f.modelos)}</span>
                {k > 0 && <span className="pcard-st">{t.enSeleccion(k)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
