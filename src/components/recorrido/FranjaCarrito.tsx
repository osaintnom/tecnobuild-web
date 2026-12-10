'use client';
import { useState } from 'react';
import { famById } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { useIrACotizar } from '@/lib/cotizar';
import { useSelection } from '@/state/selection';
import type { Motivo } from '@/state/recorrido';
import { ModelPreview } from '../ModelPreview';
import { SelectionList } from '../SelectionList';

const MAX = 6;

/** Número de la selección: rueda (CSS) cada vez que cambia después de montarse. */
function Contador({ n }: { n: number }) {
  const [n0] = useState(n);
  return <span className="rc-count"><span key={n} className={n !== n0 ? 'rc-rueda' : undefined}>{n}</span></span>;
}

interface Props {
  /** Código nuevo en vuelo: su casillero se reserva oculto y el número no lo cuenta hasta que aterriza. */
  vuelo: string | null;
  lista: boolean;
  setLista: (v: boolean) => void;
  cerrar: (m: Motivo) => void;
  /** «Pedí tu cotización» como botón lleno (no, cuando la vista ya tiene su botón lleno). */
  primario: boolean;
}

/** Pie fijo de la hoja del recorrido: la selección con miniaturas (desplegable), Salir y Pedí tu cotización. */
export function FranjaCarrito({ vuelo, lista, setLista, cerrar, primario }: Props) {
  const { selection } = useSelection();
  const { t: { recorrido: t, common } } = useI18n();
  const irACotizar = useIrACotizar();
  const items = [...selection.values()];
  const n = items.length - (vuelo && selection.has(vuelo) ? 1 : 0);
  const ultimos = items.slice(-MAX);
  const resto = items.length - ultimos.length;

  return (
    <div className="rc-franja">
      {lista && n > 0 && <div className="rc-lista" id="rcLista"><SelectionList compact /></div>}
      <button type="button" className="rc-carro" aria-expanded={lista && n > 0} aria-controls="rcLista" disabled={!n} onClick={() => setLista(!lista)}>
        <span className="rc-carro-t">{common.yourSelection} (<Contador n={n} />)</span>
        <span className="rc-thumbs" aria-hidden="true">
          {ultimos.map((it) => famById[it.familia] && (
            <span key={it.codigo} className="rc-thumb" data-codigo={it.codigo} data-slot={it.codigo === vuelo ? 'pendiente' : undefined}>
              <ModelPreview familia={famById[it.familia]} />
            </span>
          ))}
          {resto > 0 && <span className="rc-mas">{t.mas(resto)}</span>}
        </span>
      </button>
      <div className="row rc-acciones">
        <button type="button" className="btn btn-ghost" aria-label={t.salirAria} onClick={() => cerrar('salir')}>{t.salir}</button>
        <button type="button" className={`btn ${primario ? 'btn-primary' : 'btn-ghost'}`} onClick={() => { cerrar('cotizar'); irACotizar(); }}>{common.requestQuote}</button>
      </div>
    </div>
  );
}
