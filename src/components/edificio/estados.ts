import { gsap } from '@/lib/motion';
import { GAP } from './geometria';

/** Vista explotada: capas separadas una fracción k del GAP, con las terminaciones ya dibujadas (la usa la portada: el hero y el inicio de las etapas son la misma escena). */
export const K0 = 0.85;

/** Pone el edificio, dentro de `root`, en la vista explotada inicial. Se llama dentro de un gsap.matchMedia/context para que se revierta. */
export function estadoExplotado(root: Element, k = K0) {
  const q = (s: string) => gsap.utils.toArray<SVGElement>(s, root);
  gsap.set(q('.eg-all'), { y: 0 });
  gsap.set(q('.eg-lay'), { opacity: 1, y: (i: number) => -GAP * k * i });
  gsap.set(q('.eg-ground, .eg-wn, .eg-lb, .eg-ln, .eg-pc-w, .eg-pc-b, .eg-pc-bl, .eg-pc-r, .eg-shadow, .eg-dn, .eg-core, .eg-bx, .eg-glass, .eg-lit path'), { opacity: 0 });
  gsap.set(q('.eg-ground, .eg-wn, .eg-lb, .eg-ln, .eg-bx'), { opacity: 1 });
  gsap.set(q('.eg-thread, .eg-ln path'), { drawSVG: '100%' });
}
