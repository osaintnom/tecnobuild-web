'use client';
import { type RefObject, useEffect, useRef, useState } from 'react';

/**
 * Carrusel que pasa solo en pantallas angostas: avanza una tarjeta cada `seconds`, solo mientras
 * la fila está a la vista y nadie la está tocando. Es infinito: cuando `loop` es true, el componente
 * dibuja los elementos dos veces y, al llegar a la copia, la fila vuelve al principio sin que se note.
 * Pasa también con "reducir movimiento" activado (pedido para estas tres filas, 09/12/2026).
 * Debajo de la fila agrega una barra que se llena hasta el siguiente paso.
 * Cada elemento de la fila lleva `data-slide`.
 * Con `onStep`, la fila es un recorrido con orden: la barra tiene un tramo por paso (los hechos quedan llenos y el actual se
 * llena) y se avisa el paso actual cada vez que cambia.
 */
export function useAutoCarousel(ref: RefObject<HTMLElement | null>, maxWidth: number, seconds: number, onStep?: (paso: number) => void) {
  const [loop, setLoop] = useState(false);
  const avisar = useRef(onStep);
  avisar.current = onStep;

  useEffect(() => {
    const mq = matchMedia(`(max-width: ${maxWidth}px)`);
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

    const bar = document.createElement('div');
    bar.className = 'car-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.style.setProperty('--dur', `${seconds}s`);
    // Detiene el tiempo y vacía la barra.
    const stop = () => {
      clearTimeout(next);
      bar.classList.remove('run');
    };

    const slides = () => [...el.querySelectorAll<HTMLElement>(':scope > [data-slide]')];
    const offset = (s: HTMLElement[], i: number) => s[i].offsetLeft - s[0].offsetLeft;

    const total = slides().length / 2;
    const porPasos = !!avisar.current;
    const tramos = Array.from({ length: porPasos ? total : 1 }, () => {
      const tramo = document.createElement('span');
      tramo.append(document.createElement('i'));
      return tramo;
    });
    bar.append(...tramos);
    el.after(bar);
    let paso = -1;
    // El paso actual es la tarjeta más cerca del borde izquierdo (la copia cuenta como su original).
    const medir = () => {
      const s = slides();
      let cerca = 0;
      s.forEach((_, i) => { if (Math.abs(offset(s, i) - el.scrollLeft) < Math.abs(offset(s, cerca) - el.scrollLeft)) cerca = i; });
      const actual = porPasos ? cerca % total : 0;
      if (actual === paso) return;
      paso = actual;
      tramos.forEach((t, i) => { t.className = i < paso ? 'hecho' : i === paso ? 'actual' : ''; });
      avisar.current?.(paso);
    };
    medir();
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
      stop();
      if (!visible || touching) return;
      void bar.offsetWidth; // reinicia la animación
      bar.classList.add('run');
      next = window.setTimeout(advance, seconds * 1000);
    };

    // Cualquier movimiento reinicia el tiempo de lectura.
    const onScroll = () => {
      medir();
      stop();
      clearTimeout(settle);
      settle = window.setTimeout(() => { if (!touching) { rewind(); schedule(); } }, 150);
    };
    const onTouchStart = () => { touching = true; stop(); };
    const onTouchEnd = () => { touching = false; onScroll(); };

    const io = new IntersectionObserver(([e]) => { const now = e.intersectionRatio >= 0.5; if (now !== visible) { visible = now; schedule(); } }, { threshold: [0, 0.5] });
    io.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);
    return () => {
      clearTimeout(next);
      clearTimeout(settle);
      bar.remove();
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
