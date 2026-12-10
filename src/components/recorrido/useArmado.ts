'use client';
import { useEffect, useMemo, useState } from 'react';
import { cargarModelos, type Modelo } from '@/content/catalog';
import { agruparBases, elegir, modeloDe, pickDe, subpasosDe, type Attr, type Pick, type Sub } from '@/lib/combinaciones';
import { useSelection } from '@/state/selection';

/**
 * Armado de una familia dentro del recorrido: carga los modelos, preselecciona (el modelo a editar o el
 * primero) y lleva el subpaso actual. Elegir una opción avanza solo al subpaso siguiente.
 */
export function useArmado(familia: string, codigo: string | null) {
  const { selection } = useSelection();
  const [modelos, setModelos] = useState<Modelo[] | null>(null);
  const [error, setError] = useState(false);
  const [base, setBase] = useState<string | null>(null);
  const [pick, setPick] = useState<Pick>({});
  const [sub, setSub] = useState<Sub>('confirmar');
  const [nota, setNota] = useState('');
  const [notaInicial, setNotaInicial] = useState('');

  // La vista se monta de nuevo en cada cambio de familia (key), así que esto corre una vez por familia.
  useEffect(() => {
    let vivo = true;
    cargarModelos(familia).then((ms) => {
      if (!vivo) return;
      const m = ms.find((x) => x.codigo === codigo) ?? ms[0];
      if (!m) { setError(true); return; }
      const n = (codigo && selection.get(codigo)?.nota) || '';
      setModelos(ms); setBase(m.base); setPick(pickDe(m)); setNota(n); setNotaInicial(n);
      // Al editar se abre en la confirmación; si no, en el primer subpaso.
      setSub(codigo ? 'confirmar' : subpasosDe(agruparBases(ms), m.base)[0]);
    }).catch(() => vivo && setError(true));
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [familia, codigo]);

  const bases = useMemo(() => agruparBases(modelos ?? []), [modelos]);
  const variantes = bases.find(([b]) => b === base)?.[1] ?? [];
  const subpasos = subpasosDe(bases, base);
  const siguiente = (lista: Sub[], de: Sub) => lista[Math.min(lista.indexOf(de) + 1, lista.length - 1)];

  function elegirBase(b: string) {
    const primera = bases.find(([x]) => x === b)?.[1][0];
    if (!primera) return;
    setBase(b);
    setPick(pickDe(primera));
    setSub(siguiente(subpasosDe(bases, b), 'base'));
  }
  function elegirAttr(a: Attr, v: string) {
    setPick(elegir(variantes, pick, a, v));
    setSub(siguiente(subpasos, a));
  }

  return {
    modelos, error, bases, base, variantes, pick, model: modeloDe(variantes, pick),
    subpasos, sub, irSub: setSub, elegirBase, elegirAttr, nota, setNota, notaInicial,
  };
}
