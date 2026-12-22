'use client';
import { useGSAP, gsap, MQ_ANIM } from '@/lib/motion';

/**
 * Movimiento común del sitio (GSAP core + ScrollTrigger), solo con transform y opacity y solo si no se pidió «reducir movimiento»:
 *  - entrada de la cabecera de cada página (título, filo, bajada, botón) en escalera;
 *  - la foto (o el video) del hero de Inicio se asienta (scale 1,08 → 1);
 *  - filas, tarjetas y listas entran por tandas al llegar (IntersectionObserver + stagger), una vez.
 * En mobile, donde no hay tramos fijados, además entran por tandas las etapas de Qué hacemos y las tarjetas del carrusel de etapas
 * de Inicio (en desktop las mueven sus tramos), y cada foto se asienta dentro de su marco al llegar.
 * Sin movimiento o sin JS todo queda visible y quieto.
 */
const TANDAS = '.pe-item, .also-tiles li, .pasos li, .logos li, .duo-col, .team li, .tl li, .oficinas li, .etapas li, .proy, .trust-col, .panel-cc';
// En la fila deslizable (≤700px) entra la fila entera: tarjeta por tarjeta llegaban vacías al deslizar.
const TANDAS_MOVIL = '.cs-st, .o-stop';
const TANDAS_FILA = '.cs-st, .o-stops';
const MQ_MOVIL = '(max-width: 899px) and (prefers-reduced-motion: no-preference)';

/** Observa `els` y, cuando entran en pantalla, corre `entrar` con los que llegaron juntos (una vez cada uno). */
function alLlegar(els: Element[], entrar: (tanda: HTMLElement[]) => void) {
  // IntersectionObserver en vez de posiciones precalculadas: el alto de la página cambia cuando cargan fotos, el mapa y el edificio.
  let tanda: HTMLElement[] = [];
  let raf = 0;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { tanda.push(e.target as HTMLElement); io.unobserve(e.target); } });
    if (tanda.length && !raf) raf = requestAnimationFrame(() => { entrar(tanda); tanda = []; raf = 0; });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
  return () => { io.disconnect(); cancelAnimationFrame(raf); };
}

const subir = (tanda: HTMLElement[]) => gsap.to(tanda, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true, clearProps: 'transform' });

export function SiteMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ_ANIM, () => {
      const cabecera = gsap.utils.toArray<HTMLElement>('.sh-title, .page-title, .sh-line, .sh-lead, .page-lead, .sh-cta');
      if (cabecera.length) gsap.from(cabecera, { autoAlpha: 0, y: 26, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.1 });
      if (document.querySelector('.sh-media')) gsap.fromTo('.sh-media', { scale: 1.08 }, { scale: 1, duration: 2.4, ease: 'power2.out' });

      const items = gsap.utils.toArray<HTMLElement>(TANDAS);
      gsap.set(items, { autoAlpha: 0, y: 28 });
      const soltar = alLlegar(items, subir);
      return () => { soltar(); gsap.set([...items, ...cabecera, '.sh-media'], { clearProps: 'all' }); };
    });
    mm.add(MQ_MOVIL, () => {
      const items = gsap.utils.toArray<HTMLElement>(matchMedia('(max-width: 700px)').matches ? TANDAS_FILA : TANDAS_MOVIL);
      gsap.set(items, { autoAlpha: 0, y: 28 });
      const soltarItems = alLlegar(items, subir);
      // Fotos: un asentado leve dentro de su marco (.foto tiene overflow:hidden), sin máscaras ni fundidos extra.
      const fotos = gsap.utils.toArray<HTMLElement>('.foto');
      const imgs = fotos.map((f) => f.querySelector('img')).filter((i): i is HTMLImageElement => !!i);
      gsap.set(imgs, { scale: 1.06 });
      const soltarFotos = alLlegar(fotos, (tanda) => gsap.to(tanda.map((f) => f.querySelector('img')), { scale: 1, duration: 1.4, ease: 'power2.out', overwrite: true }));
      return () => { soltarItems(); soltarFotos(); gsap.set([...items, ...imgs], { clearProps: 'all' }); };
    });
    return () => mm.revert();
  });
  return null;
}
