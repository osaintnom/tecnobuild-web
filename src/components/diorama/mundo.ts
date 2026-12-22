// El mundo del diorama: un solo espacio isométrico que va de la nave en China al edificio en la Argentina.
// Medidas en unidades del mundo (100 ≈ 1 m, sin datos reales: solo para que todo guarde escala).
import { proyector, carasDe, poly, line } from '@/components/edificio/iso';
import { D, LAYERS, PROY, SHIFT, VB } from '@/components/edificio/geometria';

export const iso = proyector(1, 0, 0, 1);
export const caras = (x: number, y: number, z: number, dx: number, dy: number, dz: number) => carasDe(iso, x, x + dx, y, y + dy, z, z + dz);
export const quad = (...p: [number, number, number][]) => poly(p.map(([x, y, z]) => iso(x, y, z)));
export const seg = (a: [number, number, number], b: [number, number, number]) => line(iso(...a), iso(...b));
export const pts = (...p: [number, number, number][]) => poly(p.map(([x, y, z]) => iso(x, y, z)), false);

/** La ventana: ancho, alto, profundidad del marco y ancho del perfil. Su proporción es la de una abertura del edificio. */
export const V = { w: 150, h: 96, d: 20, f: 10 };

/* El edificio es el mismo de Qué hacemos, agrandado para que su abertura (piso 2, fachada izquierda, x 3.1–3.8) mida lo que la ventana. */
const PISO = 2, AB = { x0: 3.1, x1: 3.8, z0: LAYERS[PISO].z + 5, z1: LAYERS[PISO].z + 15 };
export const M = V.w / ((AB.x1 - AB.x0) * PROY.u);
/** Dónde queda la ventana colocada (x, y del fondo, z de abajo). */
export const HUECO = { x: 4200, y: -14, z: AB.z0 * PROY.zk * M };
const BX = HUECO.x - AB.x0 * PROY.u * M, BY = HUECO.y + 14 - D * PROY.u * M; // esquina de atrás del edificio en el mundo
const origen = iso(BX, BY, 0);
/** El balcón de ese mismo piso, al lado del hueco: ahí queda la pieza de repuesto. */
export const BALCON = { x: BX + 1.75 * PROY.u * M, y: BY + (D + 0.2) * PROY.u * M, z: (LAYERS[PISO].z + 2) * PROY.zk * M };
/** Caja del SVG del edificio dentro del mundo (mismo viewBox que Edificio.tsx). */
export const EDIFICIO = { x: origen[0] - PROY.ox * M, y: origen[1] - (PROY.oy + SHIFT - VB.y0) * M, width: VB.w * M, height: VB.h * M };
