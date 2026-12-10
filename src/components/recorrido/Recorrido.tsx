'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { famById } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { track } from '@/lib/analytics';
import { useSelection, type SelItem } from '@/state/selection';
import { useRecorrido } from '@/state/RecorridoProvider';
import type { Motivo } from '@/state/recorrido';
import { Sheet } from '../Sheet';
import { MapaPasos } from './MapaPasos';
import { PasoFamilias } from './PasoFamilias';
import { PasoFamilia } from './PasoFamilia';
import { CierreAmbiente } from './CierreAmbiente';
import { FranjaCarrito } from './FranjaCarrito';
import { animarAgregado } from './animarAgregado';
import './recorrido.css';

/**
 * Recorrido guiado en la hoja: mapa de pasos arriba, la vista actual (paso, familia o cierre) y la franja
 * de la selección abajo.
 */
export function Recorrido() {
  const { s, enviar } = useRecorrido();
  const { selection, upsert, pulse } = useSelection();
  const { t: { recorrido: t }, cat: ct } = useI18n();
  const [anuncio, setAnuncio] = useState('');
  const [lista, setLista] = useState(false);
  /** Código nuevo que está volando a la franja. */
  const [vuelo, setVuelo] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const ocupadoRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cerrar = (motivo: Motivo) => enviar({ t: 'cerrar', motivo });

  // Cada vista nueva (o cerrar) pliega la lista de la franja y corta la animación de agregar.
  useEffect(() => {
    setLista(false);
    return () => abortRef.current?.abort();
  }, [s.n, s.abierto]);

  // Vista nueva: arriba de todo y el foco en su título, salvo que se haya tocado el mapa.
  useLayoutEffect(() => {
    if (!s.abierto) return;
    bodyRef.current?.scrollTo(0, 0);
    if (s.dir !== 0 && !document.activeElement?.closest('.rc-mapa'))
      panelRef.current?.querySelector<HTMLElement>('[data-titulo]')?.focus({ preventScroll: true });
  }, [s.n, s.abierto, s.dir]);

  async function agregar(item: SelItem, boton: HTMLButtonElement, origen: HTMLElement | null) {
    if (ocupadoRef.current) return; // doble toque
    ocupadoRef.current = true;
    setOcupado(true);
    const nuevo = !selection.has(item.codigo);
    upsert(item); // el dato se guarda primero: si se corta la animación, queda guardado
    track('add_to_quote', { family: item.familia, code: item.codigo });
    setAnuncio(t.agregadoAria(item.codigo, selection.size + (nuevo ? 1 : 0)));
    setVuelo(nuevo ? item.codigo : null);
    const ctl = new AbortController();
    abortRef.current = ctl;
    const dlg = boton.closest('dialog')!;
    const listo = await animarAgregado({
      dlg, boton, origen: origen?.querySelector<HTMLElement>('.rc-pv') ?? null,
      destino: () => dlg.querySelector<HTMLElement>(nuevo ? '[data-slot="pendiente"]' : `.rc-thumb[data-codigo="${CSS.escape(item.codigo)}"]`),
      franja: dlg.querySelector<HTMLElement>('.rc-carro'), panel: panelRef.current, senal: ctl.signal,
      aterrizar: () => { setVuelo(null); pulse(); },
    });
    setVuelo(null);
    ocupadoRef.current = false;
    setOcupado(false);
    if (listo) enviar({ t: 'agregado', familia: item.familia });
  }

  const v = s.vista;
  const otra = s.otraMedida && v.k !== 'familia' ? famById[s.otraMedida] : undefined;
  return (
    <Sheet
      open={s.abierto}
      onClose={() => cerrar('salir')}
      onCancel={(e) => { if (lista) { e.preventDefault(); setLista(false); } }}
      labelledBy="rcKicker"
      kickerId="rcKicker"
      kicker={t.armar[s.rec]}
      closeLabel={t.close}
      className="sheet-rc"
      top={s.abierto && <MapaPasos />}
      footer={s.abierto && <FranjaCarrito vuelo={vuelo} lista={lista} setLista={setLista} cerrar={cerrar} primario={v.k === 'paso'} />}
      bodyRef={bodyRef}
    >
      {s.abierto && (
        <div key={s.n} ref={panelRef} className={`rc-panel${s.dir ? ' rc-in' : ''}${ocupado ? ' rc-ocupado' : ''}`} style={{ '--dir': s.dir } as React.CSSProperties}>
          {otra && <button type="button" className="tbtn rc-otra" onClick={() => enviar({ t: 'otraMedida' })}>{t.otraMedida(ct.fam(otra).nombre)}</button>}
          {v.k === 'paso' && <PasoFamilias vista={v} />}
          {v.k === 'familia' && <PasoFamilia vista={v} agregar={agregar} />}
          {v.k === 'cierre' && <CierreAmbiente cerrar={cerrar} />}
        </div>
      )}
      <p className="sr" aria-live="polite">{anuncio}</p>
    </Sheet>
  );
}
