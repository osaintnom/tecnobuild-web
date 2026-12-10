// Pasos del recorrido guiado. Hay un recorrido por ambiente y uno más para las aberturas, que no son
// un ambiente del edificio. Cada categoría del maestro pertenece a un solo paso de su recorrido.
// Si sync:catalogo trae una categoría nueva sin paso, este módulo tira un error y `npm run build` falla.
import { FAMILIAS, famById, type AmbId, type Dibujo, type Familia } from './catalog';

/** Recorrido: un ambiente del edificio o las aberturas (familias sin ambiente). */
export type RecId = AmbId | 'aberturas';

interface PasoDef { id: string; rec: RecId; dibujo: Dibujo; categorias: readonly string[] }

export const PASOS = [
  // Cocina
  { id: 'cocina-bacha', rec: 'cocina', dibujo: 'sink-drain', categorias: ['Bachas con escurridor', 'Bachas sin escurridor', 'Bachas hechas a mano', 'Bachas redondas', 'Bachas de esquinas rectas y bajo mesada', 'Mesadas de acero'] },
  { id: 'cocina-griferia', rec: 'cocina', dibujo: 'faucet', categorias: ['Grifería de cocina'] },
  { id: 'cocina-accesorios', rec: 'cocina', dibujo: 'strainer', categorias: ['Accesorios de bacha'] },
  { id: 'cocina-bajo-mesada', rec: 'cocina', dibujo: 'basket', categorias: ['Canastos bajo mesada', 'Esquineros', 'Cestos de residuos'] },
  { id: 'cocina-columnas', rec: 'cocina', dibujo: 'column', categorias: ['Columnas y laterales extraíbles', 'Despenseros', 'Paneles perforados extraíbles'] },
  { id: 'cocina-alacenas', rec: 'cocina', dibujo: 'liftup', categorias: ['Alacenas'] },
  { id: 'cocina-especieros', rec: 'cocina', dibujo: 'rack', categorias: ['Especieros', 'Canastos de puerta'] },
  { id: 'cocina-lavadero', rec: 'cocina', dibujo: 'laundry', categorias: ['Lavadero'] },
  // Baño
  { id: 'bano-mampara', rec: 'bano', dibujo: 'screen', categorias: ['Mamparas de baño'] },
  { id: 'bano-herrajes', rec: 'bano', dibujo: 'hinge', categorias: ['Herrajes de mampara'] },
  { id: 'bano-griferia', rec: 'bano', dibujo: 'faucet-b', categorias: ['Grifería de baño'] },
  { id: 'bano-bacha', rec: 'bano', dibujo: 'basin', categorias: ['Bachas de baño'] },
  // Balcón
  { id: 'balcon-barandas', rec: 'balcon', dibujo: 'rail-glass', categorias: ['Barandas de vidrio', 'Barandas de cable', 'Rellenos y barandas de aluminio'] },
  { id: 'balcon-postes', rec: 'balcon', dibujo: 'post', categorias: ['Postes de baranda'] },
  { id: 'balcon-pasamanos', rec: 'balcon', dibujo: 'handrail', categorias: ['Pasamanos y accesorios'] },
  { id: 'balcon-puertas', rec: 'balcon', dibujo: 'slider', categorias: ['Herrajes de puertas de vidrio y corredizas'] },
  { id: 'balcon-fachadas', rec: 'balcon', dibujo: 'canopy', categorias: ['Fachadas y aleros de vidrio'] },
  { id: 'balcon-otros', rec: 'balcon', dibujo: 'stair', categorias: ['Madera y materia prima', 'Escaleras'] },
  // Vestidor
  { id: 'vestidor', rec: 'vestidor', dibujo: 'wardrobe', categorias: ['Vestidor'] },
  // Aberturas (rubro sin ambiente)
  { id: 'aberturas-corredizas', rec: 'aberturas', dibujo: 'window-slide', categorias: ['Corredizas de aluminio', 'Corredizas de PVC'] },
  { id: 'aberturas-ventanas', rec: 'aberturas', dibujo: 'window-open', categorias: ['Ventanas de abrir de aluminio'] },
  { id: 'aberturas-batientes', rec: 'aberturas', dibujo: 'window-open', categorias: ['Batientes de PVC'] },
] as const satisfies readonly PasoDef[];

export type PasoId = (typeof PASOS)[number]['id'];
export type Paso = (typeof PASOS)[number];

/** Orden de los recorridos (botones «Armá tu …» y «Seguir con otro ambiente»). */
export const RECORRIDOS: readonly RecId[] = ['cocina', 'bano', 'balcon', 'vestidor', 'aberturas'];
/** Dibujo de cada recorrido. */
export const DIBUJO_RECORRIDO: Record<RecId, Dibujo> = { cocina: 'sink-drain', bano: 'screen', balcon: 'rail-glass', vestidor: 'wardrobe', aberturas: 'window-slide' };

/** Las familias sin ambiente son del rubro Aberturas y van a su propio recorrido. */
export const recDe = (f: Familia): RecId => f.ambiente ?? 'aberturas';

const PASO_DE_CATEGORIA = new Map<string, Paso>(PASOS.flatMap((p) => p.categorias.map((c) => [c, p] as const)));

// Chequeo de cobertura: corre al importar el módulo (en `next build` se importa al prerenderizar las páginas).
const errores = [
  ...FAMILIAS.filter((f) => !f.ambiente && f.rubro !== 'Aberturas').map((f) => `${f.codigo} no tiene ambiente y no es del rubro Aberturas`),
  ...FAMILIAS.filter((f) => !PASO_DE_CATEGORIA.has(f.categoria)).map((f) => `«${f.categoria}» (${f.codigo}) no tiene paso`),
  ...FAMILIAS.filter((f) => { const p = PASO_DE_CATEGORIA.get(f.categoria); return p && p.rec !== recDe(f); })
    .map((f) => `«${f.categoria}» (${f.codigo}) es de ${recDe(f)} y su paso no`),
  ...PASOS.flatMap((p, i) => p.categorias.filter((c) => PASOS.some((q, j) => j !== i && (q.categorias as readonly string[]).includes(c))).map((c) => `«${c}» está en dos pasos`)),
];
if (errores.length) throw new Error(`src/content/pasos.ts: agregá cada categoría a un paso.\n${errores.join('\n')}`);

const familiasPorPaso = new Map<PasoId, Familia[]>(PASOS.map((p) => [p.id, FAMILIAS.filter((f) => PASO_DE_CATEGORIA.get(f.categoria)?.id === p.id)]));

/** Pasos de cada recorrido que tienen familias (un paso cuyas categorías no se publican no aparece). */
export const PASOS_DE = Object.fromEntries(
  RECORRIDOS.map((r) => [r, PASOS.filter((p) => p.rec === r && familiasPorPaso.get(p.id)!.length > 0)]),
) as Record<RecId, Paso[]>;

export const pasoById = Object.fromEntries(PASOS.map((p) => [p.id, p])) as Record<PasoId, Paso>;
export const pasoDeFamilia = (codigo: string): PasoId | undefined => { const f = famById[codigo]; return f && PASO_DE_CATEGORIA.get(f.categoria)?.id; };
export const familiasDelPaso = (p: PasoId) => familiasPorPaso.get(p)!;
export const recDePaso = (p: PasoId): RecId => pasoById[p].rec;
/** Categorías del paso que tienen familias, en el orden de la definición (para los chips). */
export const categoriasDelPaso = (p: PasoId) => pasoById[p].categorias.filter((c) => familiasPorPaso.get(p)!.some((f) => f.categoria === c));
