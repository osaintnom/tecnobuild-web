'use client';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { useGSAP, gsap, MQ_ANIM } from '@/lib/motion';
import { Txt } from '@/components/Txt';
import './grafico.css';

/**
 * Esquema conceptual (sin números), sobre fondo claro (pedido del usuario, 18/12/2026): a medida que se compra más directo de fábrica, la calidad sube y el costo baja, y TECNO.BUILD
 * es el punto donde las dos curvas se cruzan. Las curvas son espejo una de la otra: con los mismos puntos de control en x
 * (0, 55, 75, 100 % del ancho) se cruzan a la mitad entre sus alturas (48 %) y en x = 61,25 % (el punto medio de la curva en t = 0,5):
 * esos dos números, PUNTO, son los del punto y de su guía (--x, --y en el CSS).
 * El SVG se dibuja en px reales (el viewBox es el tamaño medido del cuadro), así DrawSVG calcula el largo del trazo sin vueltas;
 * antes de medir (o sin JS) el cuadro se estira con preserveAspectRatio none y el trazo de 1 px no se escala. Los rótulos son HTML:
 * el texto mantiene su tamaño en mobile.
 */
const PUNTO = { x: 61.25, y: 48 } as const;
const TAM_INICIAL = { w: 700, h: 481 }; // lo que mide el cuadro en desktop (16/11); sirve para el HTML del servidor
const curvaCalidad = ({ w, h }: typeof TAM_INICIAL) => `M0 ${0.76 * h}C${0.55 * w} ${0.76 * h} ${0.75 * w} ${0.2 * h} ${w} ${0.2 * h}`;
const curvaCosto = ({ w, h }: typeof TAM_INICIAL) => `M0 ${0.2 * h}C${0.55 * w} ${0.2 * h} ${0.75 * w} ${0.76 * h} ${w} ${0.76 * h}`;

export function CalidadCosto() {
  const ref = useRef<HTMLElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const [tam, setTam] = useState(TAM_INICIAL);
  const { t: { home: { trust: { chart: t } } } } = useI18n();

  // El viewBox sigue el tamaño real del cuadro (cambia entre desktop y mobile)
  useLayoutEffect(() => {
    const el = plotRef.current!;
    const medir = () => { const r = el.getBoundingClientRect(); if (r.width && r.height) setTam({ w: Math.round(r.width), h: Math.round(r.height) }); };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Entra una vez al llegar al gráfico: las dos curvas se dibujan (DrawSVG), y al cruzarse aparece el punto con su rótulo.
  // Sin movimiento (o sin JS) todo queda dibujado: lo que oculta el CSS solo rige con html.anim.
  useGSAP(() => {
    const root = ref.current!;
    const mm = gsap.matchMedia();
    mm.add(MQ_ANIM, () => {
      const q = (s: string) => gsap.utils.toArray<SVGPathElement | HTMLElement>(s, root);
      const curvas = q('.cc-curve'), rotulos = q('.cc-lbl'), punto = q('.cc-pt'), guia = q('.cc-guide'), nombre = q('.cc-pt-lbl');
      gsap.set(curvas, { drawSVG: '0%', visibility: 'visible' });
      gsap.set([...rotulos, ...punto, ...guia, ...nombre], { visibility: 'visible', opacity: 0 });
      gsap.set(punto, { scale: 0 });
      gsap.set(guia, { scaleY: 0, transformOrigin: '50% 100%' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector('.cc-plot'), start: 'top 80%', once: true } })
        // Al terminar se sueltan los guiones: si el cuadro cambia de tamaño después, el trazo sigue entero
        .to(curvas, { drawSVG: '100%', duration: 1.8, ease: 'power2.inOut', stagger: 0.12, onComplete: () => gsap.set(curvas, { clearProps: 'strokeDasharray,strokeDashoffset' }) })
        .to(punto, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2.4)' }, 1.1)
        .to(guia, { opacity: 1, scaleY: 1, duration: 0.5, ease: 'power2.out' }, 1.3)
        .to(nombre, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 1.5)
        .to(rotulos, { opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power1.out' }, 1.6);
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <figure className="cc-fig" role="img" aria-label={t.aria} ref={ref}>
      {/* .cc-marco deja aire alrededor del área del gráfico para los rótulos de los ejes: nada queda fuera ni se corta */}
      <div className="cc-marco">
      <span className="cc-ax cc-ax-y" aria-hidden="true"><span><Txt>{t.yMore}</Txt></span><span><Txt>{t.yLess}</Txt></span></span>
      <div className="cc-plot" ref={plotRef} style={{ '--x': `${PUNTO.x}%`, '--y': `${PUNTO.y}%` } as CSSProperties}>
        <svg className="cc-svg" viewBox={`0 0 ${tam.w} ${tam.h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {/* Ejes con flecha en la punta: hacia arriba y hacia la derecha */}
          <path className="cc-axis" d={`M0 0V${tam.h}H${tam.w}M-5 8L0 0L5 8M${tam.w - 8} ${tam.h - 5}L${tam.w} ${tam.h}L${tam.w - 8} ${tam.h + 5}`} />
          <path className="cc-curve cc-q" d={curvaCalidad(tam)} data-cc="" />
          <path className="cc-curve cc-c" d={curvaCosto(tam)} data-cc="" />
        </svg>
        <span className="cc-lbl cc-lbl-q" data-cc=""><Txt>{t.y}</Txt></span>
        <span className="cc-lbl cc-lbl-c" data-cc=""><Txt>{t.x}</Txt></span>
        <i className="cc-guide" data-cc="" />
        <i className="cc-pt" data-cc="" />
        <span className="cc-pt-lbl" data-cc="">TECNO.BUILD</span>
      </div>
      <span className="cc-ax cc-ax-x" aria-hidden="true"><span><Txt>{t.xFrom}</Txt></span><span><Txt>{t.xTo}</Txt></span></span>
      </div>
    </figure>
  );
}
