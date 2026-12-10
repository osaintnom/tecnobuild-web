'use client';
import { useRouter } from 'next/navigation';
import { DIBUJO_RECORRIDO, PASOS_DE, RECORRIDOS, pasoDeFamilia, recDePaso, type PasoId } from '@/content/pasos';
import { useI18n } from '@/i18n/I18nProvider';
import { useIrACotizar } from '@/lib/cotizar';
import { previewSVG } from '@/lib/preview';
import { useSelection } from '@/state/selection';
import { useAbrirRecorrido, useRecorrido } from '@/state/RecorridoProvider';
import type { Motivo } from '@/state/recorrido';
import { SelectionList } from '../SelectionList';

/** Cierre del recorrido: lo elegido en este recorrido, en el orden de los pasos, y las salidas. */
export function CierreAmbiente({ cerrar }: { cerrar: (m: Motivo) => void }) {
  const { s } = useRecorrido();
  const { abrirRecorrido } = useAbrirRecorrido();
  const { selection } = useSelection();
  const { t: { recorrido: t, common }, href } = useI18n();
  const irACotizar = useIrACotizar();
  const router = useRouter();

  const orden = new Map<PasoId, number>(PASOS_DE[s.rec].map((p, i) => [p.id, i]));
  const items = [...selection.values()]
    .map((it) => ({ it, p: pasoDeFamilia(it.familia) }))
    .filter((x): x is { it: typeof x.it; p: PasoId } => !!x.p && recDePaso(x.p) === s.rec)
    .sort((a, b) => orden.get(a.p)! - orden.get(b.p)!)
    .map((x) => x.it);

  function volverAlCatalogo() {
    cerrar('catalogo');
    if (!document.getElementById('catalogo')) router.push(href('catalog'));
  }

  return (
    <>
      <header className="rc-tit">
        <h2 tabIndex={-1} data-titulo>{t.cierreTitulo[s.rec]}</h2>
        <p>{items.length ? t.cierreLead : t.cierreVacio}</p>
      </header>
      <SelectionList items={items} compact />
      <section className="rc-seguir">
        <h3>{t.seguir}</h3>
        <ul>
          {RECORRIDOS.filter((r) => r !== s.rec).map((r) => (
            <li key={r}>
              <button type="button" className="rc-rec" onClick={() => abrirRecorrido(r, 'cierre')}>
                <span className="rc-rec-d" aria-hidden="true" dangerouslySetInnerHTML={{ __html: previewSVG(DIBUJO_RECORRIDO[r]) }} />
                {t.armar[r]}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="row rc-salidas">
        <button type="button" className="btn btn-primary" onClick={() => { cerrar('cotizar'); irACotizar(); }}>{common.requestQuote}</button>
        <button type="button" className="btn btn-ghost" onClick={volverAlCatalogo}>{t.volverCatalogo}</button>
      </div>
    </>
  );
}
