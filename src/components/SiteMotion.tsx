'use client';
import { useGSAP, gsap, MQ_ANIM } from '@/lib/motion';

/**
 * Movimiento común del sitio (GSAP core + ScrollTrigger), solo con transform y opacity y solo si no se pidió «reducir movimiento»:
 *  - entrada de la cabecera de cada página (título, filo, bajada, botón) en escalera;
 *  - la foto del hero de Inicio se asienta (scale 1,08 → 1);
 *  - filas, tarjetas y listas entran por tandas al llegar (IntersectionObserver + stagger), una vez.
 * Sin movimiento o sin JS todo queda visible y quieto.
 */
const TANDAS = '.pe-item, .also-tiles li, .pasos li, .logos li, .duo-col, .team li, .tl li, .oficinas li, .etapas li, .proy, .trust-col, .panel-cc';

export function SiteMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ_ANIM, () => {
      const cabecera = gsap.utils.toArray<HTMLElement>('.sh-title, .page-title, .sh-line, .sh-lead, .page-lead, .sh-cta');
      if (cabecera.length) gsap.from(cabecera, { autoAlpha: 0, y: 26, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.1 });
      if (document.querySelector('.sh-media')) gsap.fromTo('.sh-media', { scale: 1.08 }, { scale: 1, duration: 2.4, ease: 'power2.out' });

      const items = gsap.utils.toArray<HTMLElement>(TANDAS);
      gsap.set(items, { autoAlpha: 0, y: 28 });
      // IntersectionObserver en vez de posiciones precalculadas: el alto de la página cambia cuando cargan fotos, el mapa y el edificio.
      let tanda: HTMLElement[] = [];
      let raf = 0;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { tanda.push(e.target as HTMLElement); io.unobserve(e.target); } });
        if (tanda.length && !raf) raf = requestAnimationFrame(() => {
          gsap.to(tanda, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true });
          tanda = []; raf = 0;
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      items.forEach((el) => io.observe(el));
      return () => { io.disconnect(); cancelAnimationFrame(raf); gsap.set([...items, ...cabecera, '.sh-media'], { clearProps: 'all' }); };
    });
    return () => mm.revert();
  });
  return null;
}
