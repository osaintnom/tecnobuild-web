'use client';
import { famById } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection, type SelItem } from '@/state/selection';
import { useAbrirRecorrido } from '@/state/RecorridoProvider';
import { ModelPreview } from './ModelPreview';

/** Modelos elegidos (todos, o `items`). `compact`: sin el ambiente, para las listas dentro del recorrido. */
export function SelectionList({ editable = true, compact = false, items }: { editable?: boolean; compact?: boolean; items?: SelItem[] }) {
  const { selection, remove } = useSelection();
  const { abrirFamilia } = useAbrirRecorrido();
  const { t: { summary: t }, cat } = useI18n();
  const lista = items ?? [...selection.values()];
  if (!lista.length) return null;
  return (
    <ul className="sel-list">
      {lista.map((s) => {
        const f = famById[s.familia];
        // El nombre se muestra en el idioma activo; el detalle queda como se eligió
        const nombre = f ? cat.fam(f).nombre : s.nombre;
        return (
          <li className="sel-item" key={s.codigo}>
            {f && <ModelPreview className="thumb" familia={f} />}
            <span>
              <span className="k">{s.ambiente && !compact ? `${cat.amb(s.ambiente).nombre} · ` : ''}{s.codigo}</span>
              <span className="nm">{nombre}</span>
              {s.detalle && <span className="cf">{s.detalle}</span>}
              {s.nota && <span className="nt">“{s.nota}”</span>}
            </span>
            {editable && (
              <span className="acts">
                <button className="tbtn" type="button" onClick={() => abrirFamilia(s.familia, s.codigo, 'editar')}>{t.edit}</button>
                <button className="tbtn" type="button" onClick={() => remove(s.codigo)} aria-label={t.removeAria(nombre, s.codigo)}>{t.remove}</button>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
