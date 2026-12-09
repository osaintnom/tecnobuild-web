'use client';
import { type RefObject, useEffect, useState } from 'react';

/**
 * Carrusel que pasa solo en pantallas angostas: avanza una tarjeta cada `seconds`, solo mientras
 * la fila está a la vista y nadie la está tocando. Es infinito: cuando `loop` es true, el componente
 * dibuja los elementos dos veces y, al llegar a la copia, la fila vuelve al principio sin que se note.
 * Con "reducir movimiento" no se activa: queda la fila que se desliza con el dedo.
 * Cada elemento de la fila lleva `data-slide`.
 */
export function useAutoCarousel(ref: RefObject<HTMLElement | null>, maxWidth: number, seconds: number) {
  const [loop, setLoop] = useState(false);

  useEffect(() => {
    const mq = matchMedia(`(max-width: ${maxWidth}px) and (prefers-reduced-motion: no-preference)`);
    const sync = () => setLoop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [maxWidth]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !loop) return;
    let next = 0;
    let settle = 0;
    let visible = false;
    let touching = false;

    const slides = () => [...el.querySelectorAll<HTMLElement>(':scope > [data-slide]')];
    const offset = (s: HTMLElement[], i: number) => s[i].offsetLeft - s[0].offsetLeft;
    // Si ya está sobre la copia, salta al mismo lugar del original.
    const rewind = () => {
      const s = slides();
      const set = offset(s, s.length / 2);
      if (el.scrollLeft >= set - 2) el.scrollLeft -= set;
    };
    const advance = () => {
      rewind();
      const s = slides();
      const i = s.findIndex((_, n) => offset(s, n) > el.scrollLeft + 8);
      if (i > 0) el.scrollTo({ left: offset(s, i), behavior: 'smooth' });
      schedule();
    };
    const schedule = () => {
      clearTimeout(next);
      if (visible && !touching) next = window.setTimeout(advance, seconds * 1000);
    };

    // Cualquier movimiento reinicia el tiempo de lectura.
    const onScroll = () => {
      clearTimeout(next);
      clearTimeout(settle);
      settle = window.setTimeout(() => { if (!touching) { rewind(); schedule(); } }, 150);
    };
    const onTouchStart = () => { touching = true; clearTimeout(next); };
    const onTouchEnd = () => { touching = false; onScroll(); };

    const io = new IntersectionObserver(([e]) => { visible = e.intersectionRatio >= 0.5; schedule(); }, { threshold: [0, 0.5] });
    io.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);
    return () => {
      clearTimeout(next);
      clearTimeout(settle);
      io.disconnect();
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.scrollLeft = 0;
    };
  }, [ref, loop, seconds]);

  return loop;
}
