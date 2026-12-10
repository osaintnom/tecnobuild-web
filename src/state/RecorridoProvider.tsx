'use client';
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { RecId } from '@/content/pasos';
import { track } from '@/lib/analytics';
import { useSelection } from './selection';
import { INICIAL, eventos, reducir, tildesDe, type Accion, type Entrada, type RecState } from './recorrido';

export interface Abrir {
  abrirFamilia: (familia: string, codigo: string | null, entrada: Entrada) => void;
  abrirRecorrido: (rec: RecId, entrada: Entrada) => void;
}

// Dos contextos: abrir (estable) lo usan la grilla, las fichas y los botones; así navegar dentro de la hoja
// no re-renderiza la grilla. El estado solo lo leen los componentes del recorrido.
const AbrirCtx = createContext<Abrir | null>(null);
const RecorridoCtx = createContext<{ s: RecState; enviar: (a: Accion) => void } | null>(null);

/** Va dentro de <SelectionProvider>: los tildes del mapa salen de la selección guardada. */
export function RecorridoProvider({ children }: { children: ReactNode }) {
  const { selection, setSummaryOpen } = useSelection();
  const [s, setS] = useState(INICIAL);
  const sRef = useRef(s);
  const selRef = useRef(selection);
  selRef.current = selection;

  // Fuera del render: los eventos necesitan el estado de antes y el de después, una sola vez.
  const enviar = useCallback((a: Accion) => {
    const prev = sRef.current, ctx = { tildes: tildesDe(selRef.current.values()) };
    const next = reducir(prev, a, ctx);
    if (next === prev) return;
    for (const [name, params] of eventos(prev, a, next, ctx)) track(name, params);
    sRef.current = next;
    setS(next);
  }, []);

  const abrir = useMemo<Abrir>(() => ({
    abrirFamilia: (familia, codigo, entrada) => { setSummaryOpen(false); enviar({ t: 'abrirFamilia', familia, codigo, entrada }); },
    abrirRecorrido: (rec, entrada) => { setSummaryOpen(false); enviar({ t: 'abrirRecorrido', rec, entrada }); },
  }), [enviar, setSummaryOpen]);
  const valor = useMemo(() => ({ s, enviar }), [s, enviar]);

  return (
    <AbrirCtx.Provider value={abrir}>
      <RecorridoCtx.Provider value={valor}>{children}</RecorridoCtx.Provider>
    </AbrirCtx.Provider>
  );
}

export function useAbrirRecorrido() {
  const ctx = useContext(AbrirCtx);
  if (!ctx) throw new Error('useAbrirRecorrido debe usarse dentro de <RecorridoProvider>');
  return ctx;
}

export function useRecorrido() {
  const ctx = useContext(RecorridoCtx);
  if (!ctx) throw new Error('useRecorrido debe usarse dentro de <RecorridoProvider>');
  return ctx;
}
