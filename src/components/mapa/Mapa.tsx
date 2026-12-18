'use client';
import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { PLACES } from '@/content/site';
import { gsap, MQ_ANIM, ScrollTrigger, useGSAP } from '@/lib/motion';
import { TIERRA } from './tierra';
import './mapa.css';

/**
 * Planisferio centrado en el Pacífico (el viewBox va de 25° O a 25° O de la vuelta siguiente: la tierra se dibuja dos veces,
 * la segunda corrida 360 unidades), así el hilo de Shenzhen a Buenos Aires cruza el océano de un solo trazo.
 * Equirectangular, como tierra.ts: x = lon + 180 (+360 al otro lado del corte), y = 90 − lat.
 */
const X0 = 155; // corte en el Atlántico, a 25° O
const MUNDO = 360;
const ANCHO = { x: X0, y: 12, w: 360, h: 136 }; // de 78° N a 58° S
const COMPACTO = { x: 218, y: 4, w: 292, h: 176 }; // mobile: de China a las Américas, con aire arriba (avatares) y abajo (rótulo)
type Vista = typeof ANCHO;
const MAX_COMPACTO = 720; // px de ancho del mapa por debajo de los cuales se usa la vista compacta

const pos = (lat: number, lon: number): [number, number] => [lon + 180 < X0 ? lon + 180 + MUNDO : lon + 180, 90 - lat];
const ORIGEN = PLACES.find((p) => p.leg === 'from')!, DESTINO = PLACES.find((p) => p.leg === 'to')!;
const [ox, oy] = pos(ORIGEN.lat, ORIGEN.lon), [dx, dy] = pos(DESTINO.lat, DESTINO.lon);
/** Curva suave por el Pacífico, al sur de Japón y de Filipinas: sin cruzar tierra ni rótulos. */
const HILO = `M${ox} ${oy}C${ox + 56} ${oy - 4} ${dx - 100} ${dy - 12} ${dx} ${dy}`;

const MERIDIANOS = Array.from({ length: 13 }, (_, i) => X0 + 25 + i * 30).filter((x) => x > X0 && x < X0 + MUNDO); // cada 30°, de 180 a 540
const PARALELOS = [60, 30, 0, -30, -60]; // latitudes

/** Línea guía y rótulo en px reales, relativos al punto: dónde termina la guía, de qué lado va el texto y su altura. */
const LADOS = {
  'up-left': { gx: 0, gy: -52, a: 'end', n: 4 },
  'up-right': { gx: 0, gy: -52, a: 'start', n: 4 },
  'down-left': { gx: 0, gy: 36, a: 'end', n: -11 },
  'down-right': { gx: 0, gy: 48, a: 'start', n: -11 },
  'down2-right': { gx: 0, gy: 66, a: 'start', n: -11 }, // más abajo, para pasar por debajo del hilo
  left: { gx: -20, gy: 0, a: 'end', n: -1 },
  right: { gx: 20, gy: 0, a: 'start', n: -1 },
} as const;

/** Marca en HTML sobre una ciudad del mapa (por ejemplo, los avatares del equipo en Nosotros). `lado`: hacia dónde se abre desde el punto. */
export type MarcaMapa = { city: string; lado: 'arriba-izq' | 'arriba-der' | 'abajo-izq'; node: ReactNode };

export function Mapa({ roles, aria, listAria, marcas = [] }: { roles: Record<string, string>; aria: string; listAria: string; marcas?: MarcaMapa[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [compacto, setCompacto] = useState(false);
  const v: Vista = compacto ? COMPACTO : ANCHO;

  // Elige la vista según el ancho y le pasa al CSS cuántos px mide una unidad del viewBox (--k), para dibujar rótulos y guías en px reales
  useLayoutEffect(() => {
    const el = ref.current!, svg = svgRef.current!;
    const medir = () => {
      const w = el.getBoundingClientRect().width;
      const c = w < MAX_COMPACTO;
      setCompacto(c);
      svg.style.setProperty('--k', String(w / (c ? COMPACTO.w : ANCHO.w)));
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // El hilo se dibuja una vez, cuando el mapa entra en pantalla. Sin movimiento o sin JS queda dibujado.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ_ANIM, () => {
      const hilo = svgRef.current!.querySelector<SVGPathElement>('.mp-hilo')!;
      gsap.set(hilo, { drawSVG: '0%', opacity: 1 }); // (con movimiento el CSS lo oculta hasta acá: sin destello del hilo entero)
      let dibuja: gsap.core.Tween | null = null;
      const entra = ScrollTrigger.create({
        trigger: ref.current!, start: 'top 70%', once: true,
        onEnter: () => { dibuja = gsap.to(hilo, { drawSVG: '100%', duration: 2.4, ease: 'power2.inOut' }); },
      });
      return () => { entra.kill(); dibuja?.kill(); };
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div className="mp" ref={ref} data-compacto={compacto || undefined}>
      <svg className="mp-svg" ref={svgRef} viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`} role="img" aria-label={aria}>
        <defs><path id="mp-tierra" d={TIERRA} /></defs>
        <g className="mp-grilla">
          {MERIDIANOS.map((x) => <path d={`M${x} ${ANCHO.y}V${ANCHO.y + ANCHO.h}`} key={x} />)}
          {PARALELOS.map((lat) => <path className={lat === 0 ? 'mp-ec' : undefined} d={`M${X0} ${90 - lat}H${X0 + MUNDO}`} key={lat} />)}
        </g>
        <g className="mp-tierra">
          <use href="#mp-tierra" />
          <use href="#mp-tierra" x={MUNDO} />
        </g>
        <path className="mp-hilo" d={HILO} />
        {PLACES.map((p) => {
          const [x, y] = pos(p.lat, p.lon), l = LADOS[compacto ? p.compact : p.label];
          const tx = l.gx + (l.a === 'start' ? 8 : -8);
          return (
            <g className={`mp-pt${p.leg ? ' mp-leg' : ''}`} data-ciudad={p.city} key={p.city} transform={`translate(${x} ${y})`}>
              <g className="mp-lb">
                <path className="mp-guia" d={`M0 0L${l.gx} ${l.gy}`} />
                <circle className="mp-dot" r={p.leg ? 4 : 5.5} />
                <text className="mp-n" x={tx} y={l.gy + l.n} textAnchor={l.a}>{p.city}</text>
                <text className="mp-r" x={tx} y={l.gy + l.n + 15} textAnchor={l.a}>{roles[p.city]}</text>
              </g>
            </g>
          );
        })}
      </svg>
      {marcas.map((m) => {
        const p = PLACES.find((q) => q.city === m.city)!;
        const [x, y] = pos(p.lat, p.lon);
        const at = { left: `${((x - v.x) / v.w) * 100}%`, top: `${((y - v.y) / v.h) * 100}%` } as CSSProperties;
        return <div className={`mp-marca mp-marca-${m.lado}`} style={at} key={m.city}>{m.node}</div>;
      })}
      <ul className="vh" aria-label={listAria}>
        {PLACES.map((p) => <li key={p.city}>{p.city}. {roles[p.city]}</li>)}
      </ul>
    </div>
  );
}
