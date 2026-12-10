// Estado del recorrido guiado: recorrido → paso → familia → cierre. Puro (sin React): `reducir` calcula
// la vista siguiente y `eventos` los eventos de GA4 de cada transición. Los subpasos de una familia
// (medida, niveles, color, variante) no viven acá: dependen de los modelos, que llegan por fetch.
import { PASOS_DE, familiasDelPaso, pasoDeFamilia, recDePaso, type PasoId, type RecId } from '@/content/pasos';

/** Desde dónde se abrió. Va a GA4 tal cual. */
export type Entrada = 'tarjeta' | 'ambiente' | 'ficha' | 'editar' | 'destacado' | 'cierre';
/** Cómo se cerró la hoja. Va a GA4 con `tour_exit`. */
export type Motivo = 'salir' | 'cotizar' | 'catalogo';

export type Vista =
  /** Tarjetas de las familias del paso; `chip` = categoría filtrada. */
  | { k: 'paso'; paso: PasoId; chip: string | null }
  /** Subpasos de una familia; `solo` = el paso tiene una sola familia (sin «volver al paso»). */
  | { k: 'familia'; paso: PasoId; familia: string; codigo: string | null; solo: boolean }
  | { k: 'cierre' };

export interface RecState {
  abierto: boolean;
  rec: RecId;
  vista: Vista;
  entrada: Entrada;
  /** Paso que eligió el recorrido solo (al abrir o después de agregar). Se limpia al aceptarlo o saltearlo. */
  sugerido: PasoId | null;
  /** Familia recién agregada: habilita «+ Otra medida de …» en la pantalla siguiente. */
  otraMedida: string | null;
  /** Sentido del deslizamiento de la vista nueva; 0 = sin deslizamiento (primera vista al abrir). */
  dir: 1 | -1 | 0;
  /** Llegó al cierre agregando en esta apertura: cerrar después no cuenta como salida a mitad de camino. */
  terminado: boolean;
  /** Sube en cada cambio de vista; es la `key` de la vista animada. */
  n: number;
}

export type Tildes = ReadonlySet<PasoId>;
export interface Ctx { tildes: Tildes }

export type Accion =
  | { t: 'abrirFamilia'; familia: string; codigo: string | null; entrada: Entrada }
  | { t: 'abrirRecorrido'; rec: RecId; entrada: Entrada }
  | { t: 'irPaso'; paso: PasoId }
  | { t: 'chip'; chip: string | null }
  | { t: 'elegirFamilia'; familia: string }
  | { t: 'volverAPaso' }
  | { t: 'otraMedida' }
  /** Al terminar la animación de agregar: paso siguiente sin tilde o cierre. */
  | { t: 'agregado'; familia: string }
  | { t: 'cerrar'; motivo: Motivo };

export const INICIAL: RecState = {
  abierto: false, rec: 'cocina', vista: { k: 'cierre' }, entrada: 'tarjeta',
  sugerido: null, otraMedida: null, dir: 0, terminado: false, n: 0,
};

/** Pasos con algún modelo elegido. Global: los PasoId son únicos entre recorridos. */
export function tildesDe(sel: Iterable<{ familia: string }>): Set<PasoId> {
  const s = new Set<PasoId>();
  for (const it of sel) { const p = pasoDeFamilia(it.familia); if (p) s.add(p); }
  return s;
}

const idx = (rec: RecId, p: PasoId) => PASOS_DE[rec].findIndex((x) => x.id === p);

/** Primer paso sin tilde desde `desde` (incluido si `incluir`), con vuelta al principio. Null = todos con tilde. */
export function proximoSinTilde(rec: RecId, desde: number, incluir: boolean, t: Tildes): PasoId | null {
  const ps = PASOS_DE[rec];
  for (let k = incluir ? 0 : 1; k <= ps.length; k++) {
    const p = ps[(desde + k) % ps.length];
    if (!t.has(p.id)) return p.id;
  }
  return null;
}

/** Vista de un paso: si tiene una sola familia, se entra directo a ella. */
function vistaPaso(p: PasoId): Vista {
  const fs = familiasDelPaso(p);
  return fs.length === 1 ? { k: 'familia', paso: p, familia: fs[0].codigo, codigo: null, solo: true } : { k: 'paso', paso: p, chip: null };
}

const vistaFamilia = (familia: string, paso: PasoId, codigo: string | null): Vista =>
  ({ k: 'familia', paso, familia, codigo, solo: familiasDelPaso(paso).length === 1 });

export const pasoActual = (v: Vista): PasoId | null => (v.k === 'cierre' ? null : v.paso);

export function reducir(s: RecState, a: Accion, ctx: Ctx): RecState {
  const ir = (vista: Vista, extra: Partial<RecState> = {}): RecState => {
    const de = pasoActual(s.vista), a2 = pasoActual(vista);
    const dir = de && a2 && idx(s.rec, a2) < idx(s.rec, de) ? -1 : 1;
    return { ...s, vista, dir, n: s.n + 1, ...extra };
  };
  // Abrir con la hoja cerrada: la primera vista no se desliza (ya entra la hoja).
  const abrir = (rec: RecId): Partial<RecState> => ({ abierto: true, rec, otraMedida: null, terminado: false, ...(s.abierto ? {} : { dir: 0 as const }) });
  switch (a.t) {
    case 'abrirFamilia': {
      const p = pasoDeFamilia(a.familia);
      if (!p) return s;
      const rec = recDePaso(p);
      return ir(vistaFamilia(a.familia, p, a.codigo), {
        ...abrir(rec), entrada: s.abierto && s.rec === rec ? s.entrada : a.entrada, sugerido: null,
        ...(s.abierto ? { dir: 1 } : {}),
      });
    }
    case 'abrirRecorrido': {
      const p = proximoSinTilde(a.rec, 0, true, ctx.tildes);
      return ir(p ? vistaPaso(p) : { k: 'cierre' }, { dir: 1, ...abrir(a.rec), entrada: a.entrada, sugerido: p });
    }
    case 'irPaso': return ir(vistaPaso(a.paso), { sugerido: null });
    case 'chip': return s.vista.k === 'paso' ? { ...s, vista: { ...s.vista, chip: a.chip } } : s; // sin animación: no cambia n
    case 'elegirFamilia': return s.vista.k === 'paso' ? ir(vistaFamilia(a.familia, s.vista.paso, null), { sugerido: null }) : s;
    case 'volverAPaso': return s.vista.k === 'familia' && !s.vista.solo ? ir({ k: 'paso', paso: s.vista.paso, chip: null }, { dir: -1 }) : s;
    case 'otraMedida': {
      const p = s.otraMedida && pasoDeFamilia(s.otraMedida);
      return p ? ir(vistaFamilia(s.otraMedida!, p, null), { dir: -1, sugerido: null, otraMedida: null }) : s;
    }
    case 'agregado': {
      // La selección puede no tener todavía lo agregado: el paso de esta familia se suma a mano.
      const pa = pasoDeFamilia(a.familia);
      if (!pa) return s;
      const sig = proximoSinTilde(s.rec, idx(s.rec, pa), false, new Set(ctx.tildes).add(pa));
      return sig
        ? ir(vistaPaso(sig), { dir: 1, sugerido: sig, otraMedida: a.familia })
        : ir({ k: 'cierre' }, { dir: 1, sugerido: null, otraMedida: a.familia, terminado: true });
    }
    case 'cerrar': return s.abierto ? { ...s, abierto: false } : s;
  }
}

export type Evento = [name: string, params: Record<string, string | number>];

/** Eventos de GA4 de una transición (`p` antes, `n` después). `add_to_quote` lo manda el botón Agregar. */
export function eventos(p: RecState, a: Accion, n: RecState, ctx: Ctx): Evento[] {
  const ev: Evento[] = [];
  const pasos = PASOS_DE[p.rec];
  if ((a.t === 'abrirFamilia' || a.t === 'abrirRecorrido') && (!p.abierto || p.rec !== n.rec))
    ev.push(['tour_start', { room: n.rec, entry: n.entrada }]);
  if (a.t === 'abrirFamilia') ev.push(['configurator_open', { family: a.familia }]); // se conserva el evento de antes
  if (p.abierto && p.sugerido) {
    const accepted =
      (a.t === 'elegirFamilia' && p.vista.k === 'paso' && p.vista.paso === p.sugerido) ||
      // Paso sugerido con una sola familia: entrar ya es aceptarlo; se cuenta al agregar desde ahí.
      (a.t === 'agregado' && p.vista.k === 'familia' && p.vista.solo && p.vista.paso === p.sugerido);
    if (accepted) ev.push(['tour_suggestion_accept', { room: p.rec, step: p.sugerido }]);
    else if (!n.sugerido || n.sugerido !== p.sugerido) ev.push(['tour_suggestion_skip', { room: p.rec, step: p.sugerido, via: a.t }]);
  }
  if (a.t === 'agregado' && n.vista.k === 'cierre') ev.push(['tour_complete', { room: n.rec, steps: PASOS_DE[n.rec].length }]);
  if (a.t === 'cerrar' && p.abierto && p.vista.k !== 'cierre' && !p.terminado)
    ev.push(['tour_exit', {
      room: p.rec, step: pasoActual(p.vista) ?? 'cierre', reason: a.motivo,
      done: pasos.filter((x) => ctx.tildes.has(x.id)).length, total: pasos.length,
    }]);
  return ev;
}
