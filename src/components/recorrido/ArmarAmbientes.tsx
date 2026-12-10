'use client';
import { DIBUJO_RECORRIDO, RECORRIDOS } from '@/content/pasos';
import { useI18n } from '@/i18n/I18nProvider';
import { previewSVG } from '@/lib/preview';
import { useAbrirRecorrido } from '@/state/RecorridoProvider';

/** Entradas al recorrido desde el catálogo: un botón por ambiente y uno para las aberturas. */
export function ArmarAmbientes() {
  const { abrirRecorrido } = useAbrirRecorrido();
  const { t: { recorrido: t } } = useI18n();
  return (
    <div className="rc-entradas" role="group" aria-labelledby="rcEntradas">
      <p className="rc-entradas-t" id="rcEntradas">{t.armarTitulo}</p>
      <ul>
        {RECORRIDOS.map((r) => (
          <li key={r}>
            <button type="button" className="rc-rec" onClick={() => abrirRecorrido(r, 'ambiente')}>
              <span className="rc-rec-d" aria-hidden="true" dangerouslySetInnerHTML={{ __html: previewSVG(DIBUJO_RECORRIDO[r]) }} />
              {t.armar[r]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
