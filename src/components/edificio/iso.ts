// Proyección isométrica (30°) y helpers compartidos por el edificio y el diorama de China y la Argentina.
export const COS = Math.cos(Math.PI / 6);
export type P = [number, number];

export const r1 = (n: number) => Math.round(n * 10) / 10;

/** Un punto (x a lo largo de la fachada izquierda, y a lo largo de la derecha, z hacia arriba) cae en pantalla. u: píxeles por unidad; zk: estiramiento vertical. */
export const proyector = (u: number, ox: number, oy: number, zk: number) => (x: number, y: number, z = 0): P =>
  [r1(ox + (x - y) * u * COS), r1(oy + (x + y) * (u / 2) - z * zk)];

export const poly = (pts: P[], close = true) => `M${pts.map((p) => p.join(' ')).join('L')}${close ? 'Z' : ''}`;
export const line = (a: P, b: P) => `M${a.join(' ')}L${b.join(' ')}`;

/** Las tres caras visibles de una caja: arriba (t), izquierda (l, la del plano y1) y derecha (r, la del plano x1). */
export const carasDe = (iso: (x: number, y: number, z?: number) => P, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => ({
  t: poly([iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)]),
  l: poly([iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)]),
  r: poly([iso(x1, y0, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1)]),
});
