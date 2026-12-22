import { gsap } from '@/lib/motion';
import { POSES, CAMION, CARGA, atributos, type Pose } from './poses';

/**
 * Línea de tiempo del diorama: el tiempo k es el paso k (desde 0); cada paso se sostiene y en la segunda mitad viaja al siguiente.
 * La mueve el scroll (DioramaVivo.tsx) con gsap.to(tl, { time }).
 */
export function animarDiorama(raiz: Element) {
  const piezas = new Map<string, Element>();
  raiz.querySelectorAll('.dm [data-k]').forEach((el) => piezas.set(el.getAttribute('data-k')!, el));
  const estado: Pose = { ...POSES[0] };
  const pintar = () => {
    for (const [k, attrs] of Object.entries(atributos(estado))) {
      const el = piezas.get(k);
      if (el) for (const [n, v] of Object.entries(attrs)) el.setAttribute(n, String(v));
    }
  };
  const tl = gsap.timeline({ paused: true, onUpdate: pintar, defaults: { ease: 'power2.inOut' } });
  // Dentro de cada viaje, cada cosa tiene su momento: [desde, duración] sobre un tramo de .5.
  const tiempos: Partial<Record<keyof Pose, [number, number]>> = {
    ok: [0.34, 0.16], barre: [0.3, 0.5], caja: [0, 0.2], plano: [0.15, 0.3], cotas: [0.25, 0.25],
    grua: [0, 0.2], hueco: [0.4, 0.1], luces: [0.4, 0.2], repuesto: [0.35, 0.15],
  };
  const DESPACHO = 6; // el paso en que la ventana baja del barco, va en el camión y la sube la grúa
  const aMano: (keyof Pose)[] = ['wx', 'wy', 'wz', 'camion', 'caja', 'grua'];
  POSES.slice(1).forEach((pose, i) => {
    const antes = POSES[i];
    (Object.keys(pose) as (keyof Pose)[]).forEach((k) => {
      if (pose[k] === antes[k] || (i + 1 === DESPACHO && aMano.includes(k))) return;
      const [desde, dura] = tiempos[k] ?? [0, 0.5];
      tl.fromTo(estado, { [k]: antes[k] }, { [k]: pose[k], duration: dura, immediateRender: false }, i + 0.5 + desde);
    });
  });
  // Despacho en tres tiempos: del barco al camión, el camión hasta la obra y la grúa que la levanta.
  const t0 = DESPACHO - 0.5;
  const sobre = (x: number) => ({ wx: x + CARGA.x, wy: CAMION.y + CARGA.y, wz: CARGA.z });
  const { wx, wy, wz } = POSES[DESPACHO - 1], fin = POSES[DESPACHO];
  tl.fromTo(estado, { wx, wy, wz }, { ...sobre(CAMION.desde), duration: 0.18, immediateRender: false }, t0)
    .fromTo(estado, { ...sobre(CAMION.desde), camion: 0 }, { ...sobre(CAMION.hasta), camion: 1, duration: 0.2, immediateRender: false }, t0 + 0.18)
    .fromTo(estado, { ...sobre(CAMION.hasta), caja: 1, grua: 0 }, { wx: fin.wx, wy: fin.wy, wz: fin.wz, caja: 0, grua: 1, duration: 0.12, immediateRender: false }, t0 + 0.38);
  // Las luces del edificio (piezas del mismo Edificio.tsx): apagadas hasta que la ventana queda colocada.
  const luces = raiz.querySelectorAll('.dm .eg-lit path');
  tl.fromTo(luces, { opacity: 0 }, { opacity: 0.9, duration: 0.15, stagger: { amount: 0.2, from: 'random' }, immediateRender: false }, 6.9);
  tl.set({}, {}, 8);
  gsap.set(luces, { opacity: 0 });
  pintar();
  return {
    tl,
    revertir() {
      tl.kill();
      gsap.set(luces, { clearProps: 'opacity' });
      Object.assign(estado, POSES[0]);
      pintar();
    },
  };
}
