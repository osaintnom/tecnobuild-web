// Geometría del edificio en axonometría (isométrica 30°): todo son puntos de un SVG 2D, sin CSS 3D.
// Un punto del espacio (x a lo largo de la fachada izquierda, y a lo largo de la derecha, z hacia arriba) cae en
// pantalla en iso(x, y, z). Las capas se dibujan de abajo hacia arriba: la de arriba tapa a la de abajo (pintor).
// El edificio: planta baja más alta, seis pisos de departamentos con balcón de baranda de vidrio, losas finas y azotea.

/** y0: el borde de arriba del viewBox. En la vista explotada el dibujo ocupa de 58 a 601; con y0 = 24 queda centrado en el alto (34 de aire arriba y 33 abajo). */
export const VB = { w: 400, h: 610, y0: 24 };
const U = 38; // píxeles del SVG por unidad
const C = U * Math.cos(Math.PI / 6);
const S = U / 2;
const OX = 175, OY = 430; // esquina de atrás, a nivel del suelo, con el edificio armado
const ZK = 1.7; // estiramiento vertical: los pisos de la isométrica pura quedan bajos y el edificio se ve achatado
/** Cuánto se sube todo el dibujo al armarse: el edificio queda centrado y no abajo con aire arriba (translate del grupo .eg-all). */
export const SHIFT = -46;

export const W = 4, D = 3; // planta (unidades)
export const PISOS = 6; // pisos sobre la planta baja
export const GAP = 22; // cuánto se separa cada capa de la de abajo en la vista explotada
const LOSA = 2.5; // espesor de la losa de cada capa
const OVER = 0.12; // cuánto sobresale la losa del muro

type Kind = 'pb' | 'fl' | 'roof';
export const LAYERS: { h: number; z: number; kind: Kind }[] = (() => {
  const hs: [number, Kind][] = [[28, 'pb'], ...Array.from({ length: PISOS }, () => [18, 'fl'] as [number, Kind]), [6, 'roof']];
  let z = 0;
  return hs.map(([h, kind]) => { const l = { h, z, kind }; z += h; return l; });
})();

const r1 = (n: number) => Math.round(n * 10) / 10;
const iso = (x: number, y: number, z = 0): [number, number] => [r1(OX + (x - y) * C), r1(OY + (x + y) * S - z * ZK)];
const poly = (pts: [number, number][], close = true) => `M${pts.map((p) => p.join(' ')).join('L')}${close ? 'Z' : ''}`;
const line = (a: [number, number], b: [number, number]) => `M${a.join(' ')}L${b.join(' ')}`;

/** Las tres caras visibles de una caja entre z0 y z1, con una holgura e alrededor de la planta. */
const faces = (z0: number, z1: number, e = 0, x0 = -e, x1 = W + e, y0 = -e, y1 = D + e) => ({
  t: poly([iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)]),
  l: poly([iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)]),
  r: poly([iso(x1, y0, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1)]),
});
const rectL = (x0: number, x1: number, y: number, z0: number, z1: number) => poly([iso(x0, y, z0), iso(x1, y, z0), iso(x1, y, z1), iso(x0, y, z1)]);
const rectR = (x: number, y0: number, y1: number, z0: number, z1: number) => poly([iso(x, y0, z0), iso(x, y1, z0), iso(x, y1, z1), iso(x, y0, z1)]);

/** Parante y travesaño de una abertura (detalle del edificio terminado): sobre la fachada izquierda (y = D) o la derecha (x = W). */
const mullL = (x0: number, x1: number, z0: number, z1: number) => {
  const xm = (x0 + x1) / 2, zt = z0 + (z1 - z0) * 0.72;
  return line(iso(xm, D, z0), iso(xm, D, z1)) + line(iso(x0, D, zt), iso(x1, D, zt));
};
const mullR = (y0: number, y1: number, z0: number, z1: number) => {
  const ym = (y0 + y1) / 2, zt = z0 + (z1 - z0) * 0.72;
  return line(iso(W, ym, z0), iso(W, ym, z1)) + line(iso(W, y0, zt), iso(W, y1, zt));
};
type Abertura = [cara: 'L' | 'R', a: number, b: number, z0: number, z1: number];
const abrir = (ab: Abertura[]) => ({
  openings: ab.map(([c, a, b, z0, z1]) => (c === 'L' ? rectL(a, b, D, z0, z1) : rectR(W, a, b, z0, z1))),
  mullions: ab.map(([c, a, b, z0, z1]) => (c === 'L' ? mullL(a, b, z0, z1) : mullR(a, b, z0, z1))),
});

const BAL = { x0: 1.1, x1: 2.9, d: 0.75 }; // balcón sobre la fachada izquierda
const COCINA = [0.8, 2.4, 2.1, 2.85], BANO = [2.8, 3.7, 1.6, 2.85];

/** Todo lo que se dibuja de la capa i. */
export function capa(i: number) {
  const { h, z: z0, kind } = LAYERS[i];
  const z1 = z0 + h, zw = z0 + LOSA;
  const out = {
    kind, z0, z1,
    slab: faces(z0, zw, OVER),
    wall: faces(zw, z1),
    planks: [0.75, 1.5, 2.25].map((y) => line(iso(0, y, z1), iso(W, y, z1))),
    openings: [] as string[],
    mullions: [] as string[],
    rails: [] as string[],
    balcony: [] as string[],
    glass: [] as string[],
    blocks: [] as string[],
    core: null as null | ReturnType<typeof faces>,
    rail: [] as string[],
    label: (() => { const [x, y] = iso(0, D, z0 + (kind === 'roof' ? 12 : h / 2)); return { x, y }; })(),
  };
  if (kind === 'pb') {
    Object.assign(out, abrir([
      ['L', 0.25, 1.75, z0 + 4, z0 + 22], ['L', 2.25, 3.75, z0 + 4, z0 + 22],
      ['R', 0.4, 1.4, z0 + 3, z0 + 22], ['R', 1.8, 2.7, z0 + 9, z0 + 22],
    ]));
  } else if (kind === 'fl') {
    const a = z0 + 5, b = z0 + 15;
    Object.assign(out, abrir([
      ['L', 0.2, 0.9, a, b], ['L', 3.1, 3.8, a, b], ['L', 1.4, 2.6, z0 + 3, b],
      ['R', 0.3, 1.1, a, b], ['R', 1.9, 2.7, a, b],
    ]));
    const zs = z0 + 2, zr = zs + 7;
    out.balcony = [
      poly([iso(BAL.x0, D, zs), iso(BAL.x1, D, zs), iso(BAL.x1, D + BAL.d, zs), iso(BAL.x0, D + BAL.d, zs)]),
      rectL(BAL.x0, BAL.x1, D + BAL.d, z0, zs),
      rectR(BAL.x1, D, D + BAL.d, z0, zs),
    ];
    out.glass = [rectL(BAL.x0, BAL.x1, D + BAL.d, zs, zr), rectR(BAL.x1, D, D + BAL.d, zs, zr)];
    out.rails = [line(iso(BAL.x0, D + BAL.d, zr), iso(BAL.x1, D + BAL.d, zr)) + line(iso(BAL.x1, D, zr), iso(BAL.x1, D + BAL.d, zr))];
    const bl = i % 2 ? COCINA : BANO;
    out.blocks = (() => {
      const [x0, x1, y0, y1] = bl, z = z1, hh = 5;
      const f = faces(z, z + hh, 0, x0, x1, y0, y1);
      return [f.t, f.l, f.r];
    })();
  } else {
    out.core = faces(z1, z1 + 9, 0, 1.4, 2.6, 0.9, 1.9);
    const top = z1 + 7;
    out.rail = [
      poly([iso(0, D, top), iso(W, D, top), iso(W, 0, top)], false),
      ...[0, 1, 2, 3, 4].map((x) => line(iso(x, D, z1), iso(x, D, top))),
      ...[0, 1.5, 3].map((y) => line(iso(W, y, z1), iso(W, y, top))),
    ];
  }
  return out;
}

/** y (en unidades del viewBox) del rótulo de la capa i, con las capas separadas una fracción k del GAP (la vista explotada). La línea punteada del rótulo está a esa altura. */
export const rotuloY = (i: number, k: number) => capa(i).label.y - GAP * k * i;

/** Suelo (un poco más grande que la planta), su borde naranja del frente y la sombra. */
const G0 = -1, GW = W + 1, GD = D + 1;
export const ground = poly([iso(G0, G0), iso(GW, G0), iso(GW, GD), iso(G0, GD)]);
export const thread = poly([iso(G0, GD), iso(GW, GD), iso(GW, G0)], false);
export const shadow = { cx: iso(W / 2 + 0.7, D / 2 + 0.3)[0], cy: iso(W / 2 + 0.7, D / 2 + 0.3)[1], rx: 150, ry: 62 };
