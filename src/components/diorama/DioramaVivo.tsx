'use client';
import { useRef } from 'react';
import { Diorama } from './Diorama';
import { animarDiorama } from './animar';
import { gsap, useGSAP, clamp, MQ_REDUCED } from '@/lib/motion';

/**
 * El diorama atado a la lectura: el tiempo es el paso (`.eq-paso`) que cruza la línea de lectura, más cuánto se avanzó en él.
 * Se carga recién al acercarse a la sección (EquipoMovil.tsx). Con «reducir movimiento» cambia de escena con cada paso, sin viaje.
 */
export default function DioramaVivo({ linea }: { linea: () => number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const pasos = [...ref.current!.closest('.eq')!.querySelectorAll<HTMLElement>('.eq-paso')];
    const quieto = matchMedia(MQ_REDUCED);
    const { tl, revertir } = animarDiorama(ref.current!);
    let raf = 0;
    const leer = () => {
      const y = linea();
      let time = 0;
      pasos.forEach((el, k) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y) time = k + (quieto.matches ? 0 : clamp((y - r.top) / r.height));
      });
      return quieto.matches && time === pasos.length - 1 ? tl.duration() : time;
    };
    const medir = () => {
      raf = 0;
      const time = leer();
      if (quieto.matches) tl.time(time);
      else if (Math.abs(time - tl.time()) > 0.001) gsap.to(tl, { time, duration: 0.6, ease: 'power2.out', overwrite: true });
    };
    const pedir = () => { raf ||= requestAnimationFrame(medir); };
    tl.time(leer());
    // Solo escucha el scroll mientras el escenario está en pantalla.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener('scroll', pedir, { passive: true }); pedir(); } else removeEventListener('scroll', pedir);
    });
    io.observe(ref.current!);
    addEventListener('resize', pedir);
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      removeEventListener('scroll', pedir); removeEventListener('resize', pedir);
      gsap.killTweensOf(tl); revertir();
    };
  }, { scope: ref });
  return <div className="dm-vivo" ref={ref}><Diorama /></div>;
}
