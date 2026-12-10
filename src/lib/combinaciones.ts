// Combinaciones de una familia: medidas (código base) y, dentro de cada medida, niveles, color y variante.
// Dentro de una medida, las combinaciones que no existen se ven apagadas; si se elige una igual,
// se toma la primera variante que tenga ese valor.
import type { Modelo } from '@/content/catalog';

export type Attr = 'niveles' | 'color' | 'variante';
export const ATTRS: readonly Attr[] = ['niveles', 'color', 'variante'];
export type Pick = Partial<Record<Attr, string>>;

export const val = (m: Modelo, a: Attr) => (m[a] == null ? undefined : String(m[a]));
export const dims = (m?: Modelo) => (m?.dim ? `${m.dim.map((d) => d ?? '—').join(' × ')} mm` : undefined);
export const pickDe = (m: Modelo): Pick => Object.fromEntries(ATTRS.map((a) => [a, val(m, a)]));

/** Medidas o modelos de la familia: un código base puede tener varias variantes. */
export function agruparBases(modelos: Modelo[]): [string, Modelo[]][] {
  const g = new Map<string, Modelo[]>();
  modelos.forEach((m) => g.set(m.base, [...(g.get(m.base) ?? []), m]));
  return [...g.entries()];
}

/** Medidas que coinciden con lo buscado (medida, detalle o código). */
export function buscarBases(bases: [string, Modelo[]][], query: string) {
  const q = query.trim().toLowerCase();
  return q ? bases.filter(([b, ms]) => `${b} ${ms[0].medida ?? ''} ${ms[0].detalle ?? ''}`.toLowerCase().includes(q)) : bases;
}

/** Atributos que tienen algún valor dentro de la medida, con sus valores. */
export const opcionesDe = (variantes: Modelo[]) =>
  ATTRS.map((a) => ({ a, vals: [...new Set(variantes.map((m) => val(m, a)).filter(Boolean))] as string[] })).filter((o) => o.vals.length > 0);

/** Si el valor existe junto a lo ya elegido en los otros atributos. */
export const disponible = (variantes: Modelo[], pick: Pick, a: Attr, v: string) =>
  variantes.some((m) => val(m, a) === v && ATTRS.every((b) => b === a || !pick[b] || val(m, b) === pick[b]));

/** Modelo que resulta de lo elegido (o la primera variante de la medida). */
export const modeloDe = (variantes: Modelo[], pick: Pick): Modelo | undefined =>
  variantes.find((m) => ATTRS.every((a) => !pick[a] || val(m, a) === pick[a])) ?? variantes[0];

/** Elegir un valor: si la combinación no existe, se toma la primera variante que tenga ese valor. */
export function elegir(variantes: Modelo[], pick: Pick, a: Attr, v: string): Pick {
  const next = { ...pick, [a]: v };
  const exact = variantes.find((m) => ATTRS.every((b) => !next[b] || val(m, b) === next[b]));
  if (exact) return next;
  const fallback = variantes.find((m) => val(m, a) === v);
  return Object.fromEntries(ATTRS.map((b) => [b, fallback ? val(fallback, b) : undefined]));
}

/** Subpasos del recorrido dentro de una familia. */
export type Sub = 'base' | Attr | 'confirmar';

/**
 * Subpasos para una medida: la medida si hay más de una, cada atributo con más de una opción en esa medida
 * y la confirmación. Se calcula por medida (no por lo ya elegido) para que la cantidad no salte mientras elegís.
 */
export function subpasosDe(bases: [string, Modelo[]][], base: string | null): Sub[] {
  const variantes = bases.find(([b]) => b === base)?.[1] ?? [];
  return [...(bases.length > 1 ? ['base' as const] : []), ...opcionesDe(variantes).filter((o) => o.vals.length > 1).map((o) => o.a), 'confirmar'];
}
