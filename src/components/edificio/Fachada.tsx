'use client';
import { useRef } from 'react';
import { useGSAP, gsap, MQ_ANIM } from '@/lib/motion';

// Fachada de un edificio de departamentos en elevación, en coordenadas locales: (0,0) = esquina inferior izquierda sobre
// el suelo, y negativo hacia arriba. Planta baja alta, cinco pisos con balcón de baranda de vidrio, retiro y azotea.
const W = 120, PB = 54, PISO = 36, AZOTEA = 270, RETIRO = 234;
const G = 316; // y del suelo en el viewBox (320 × 330)
const X = 100; // x de la esquina izquierda: a la izquierda queda lugar para que el hilo llegue por el piso

const rect = (x: number, y: number, w: number, h: number) => <rect className="cf-fill" x={x} y={y} width={w} height={h} />;
const losas = [0, 1, 2, 3, 4, 5].map((k) => `M-4 ${-(PB + PISO * k)}H${W + 4}`);

/** Un piso tipo: ventana con parante, puerta ventana, ventana chica y baranda de vidrio sobre la losa. */
function Piso({ k }: { k: number }) {
  const yb = -(PB + PISO * (k - 1)), yt = yb - PISO;
  const vidrio = [62, 72, 82, 92, 102].map((x) => `M${x} ${yb - 12}V${yb}`).join('');
  return (
    <g className="cf-row">
      {rect(8, yt + 8, 28, 20)}
      {rect(58, yt + 6, 22, 26)}
      {rect(90, yt + 10, 18, 18)}
      <path className="cf-ln" d={`M22 ${yt + 8}V${yt + 28}M69 ${yt + 6}V${yt + 32}M52 ${yb}V${yb - 12}H114V${yb}${vidrio}`} />
    </g>
  );
}

/**
 * Add-on del cierre de la portada: la fachada dibujada en líneas de 1 px y el hilo naranja (la barra del logo) que
 * llega por el piso, sube por el contorno del edificio y sale hacia el botón (a la derecha en desktop, hacia arriba
 * en mobile, donde la fachada queda debajo). Se dibuja una sola vez, al entrar en pantalla (DrawSVG, sin tramo fijo).
 * Sin movimiento o sin JS queda dibujada entera y quieta. Es decorativa: va oculta para lectores de pantalla.
 */
export function Fachada() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // `fin` es el tramo de salida que se ve en este ancho: hacia la derecha (desktop) o hacia arriba (mobile).
    const dibujar = (fin: string) => () => {
      const svg = ref.current!;
      const q = (s: string) => gsap.utils.toArray<SVGElement>(s, svg);
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: svg, start: 'top 80%', once: true } });
      tl.fromTo(q('.cf-hilo'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.8, ease: 'power1.inOut' }, 0)
        .fromTo(q('.cf-slab'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5, stagger: 0.1 }, 0.5)
        .fromTo(q('.cf-row'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.16 }, 0.7)
        .fromTo(q(`${fin} .cf-tail`), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, ease: 'power1.inOut' }, 1.7)
        .fromTo(q(`${fin} .cf-head`), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 2.3);
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    };
    mm.add(`${MQ_ANIM} and (min-width: 900px)`, dibujar('.cf-end-d'));
    mm.add(`${MQ_ANIM} and (max-width: 899px)`, dibujar('.cf-end-m'));
    return () => mm.revert();
  }, { scope: ref });

  return (
    <svg className="cf" ref={ref} viewBox="0 0 320 330" aria-hidden="true">
      <g transform={`translate(${X} ${G})`}>
        {losas.map((d) => <path className="cf-slab" d={d} key={d} />)}
        <path className="cf-slab" d={`M4 ${-AZOTEA}H${W - 4}`} />
        <g className="cf-row">
          {rect(8, -46, 34, 36)}{rect(50, -40, 20, 40)}{rect(80, -38, 32, 38)}
          <path className="cf-ln" d="M25-46V-10M46-46H74M80-30H112M80-22H112M80-14H112" />
        </g>
        {[1, 2, 3, 4, 5].map((k) => <Piso k={k} key={k} />)}
        <g className="cf-row">
          {rect(16, -262, 40, 22)}{rect(64, -262, 40, 22)}
          <path className="cf-ln" d="M4-234V-244H116V-234M44-270V-284H76V-270M60-284V-296" />
        </g>
        <path className="cf-hilo" d={`M-${X} 0H0V${-RETIRO}H8V${-AZOTEA}H${W - 8}V${-RETIRO}H${W}V0`} />
        <g className="cf-end cf-end-d">
          <path className="cf-tail" d={`M${W} 0H212`} />
          <path className="cf-head" d="M203-7L212 0L203 7" />
        </g>
        <g className="cf-end cf-end-m">
          <path className="cf-tail" d={`M${W} 0H162V-306`} />
          <path className="cf-head" d="M155-297L162-306L169-297" />
        </g>
      </g>
    </svg>
  );
}
