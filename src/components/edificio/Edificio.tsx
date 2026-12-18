'use client';
import { useId } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { VB, SHIFT, LAYERS, capa, ground, thread, shadow } from './geometria';
import './edificio.css';

const paths = (ds: string[]) => ds.map((d, k) => <path d={d} key={k} />);

/**
 * Edificio en axonometría: planta baja, seis pisos con balcón de vidrio y azotea, como capas de un SVG 2D (isométrica
 * dibujada, sin CSS 3D). Sin JS o sin movimiento queda terminado: capas encastradas, caras en hueso, baranda y borde del
 * suelo en naranja, sombra. Portada lo anima por clases: .eg-lay (capa), .eg-ln / .eg-wn (solado y aberturas),
 * .eg-pc-* (piezas en naranja), .eg-dn (caras terminadas), .eg-glass y .eg-lit (aberturas oscuras y ventanas encendidas), .eg-shadow, .eg-ground, .eg-thread, .eg-lb (rótulo de piso).
 */
/**
 * `detalle`: el edificio terminado con más realismo (Qué hacemos): luz en las caras, vidrio con reflejo, parantes y travesaños en
 * las aberturas y pasamanos en los balcones. Los colores salen de variables de edificio.css.
 */
export function Edificio({ detalle = false }: { detalle?: boolean }) {
  const { t: { home: { buildingAria }, building: tb } } = useI18n();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gid = `eg-sombra-${uid}`;
  const g = (n: string) => `eg-${n}-${uid}`;
  const pinta = (n: string): React.CSSProperties | undefined => (detalle ? { fill: `url(#${g(n)})` } : undefined);
  const names = [tb.ground, ...Array.from({ length: LAYERS.length - 2 }, (_, k) => tb.floor(k + 1)), tb.roof];

  return (
    <svg className="eg" viewBox={`0 ${VB.y0} ${VB.w} ${VB.h}`} role="img" aria-label={buildingAria} preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id={gid}>
          <stop offset="0" stopColor="#000" stopOpacity=".62" />
          <stop offset=".6" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        {detalle && <>
          <linearGradient id={g('l')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--eg-l1)' }} /><stop offset="1" style={{ stopColor: 'var(--eg-l2)' }} /></linearGradient>
          <linearGradient id={g('r')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--eg-r1)' }} /><stop offset="1" style={{ stopColor: 'var(--eg-r2)' }} /></linearGradient>
          <linearGradient id={g('v')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--eg-v1)' }} /><stop offset=".45" style={{ stopColor: 'var(--eg-v2)' }} />
            <stop offset=".55" style={{ stopColor: 'var(--eg-v3)' }} /><stop offset="1" style={{ stopColor: 'var(--eg-v1)' }} />
          </linearGradient>
          <linearGradient id={g('b')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--eg-b1)' }} /><stop offset="1" style={{ stopColor: 'var(--eg-b2)' }} /></linearGradient>
        </>}
      </defs>
      <g className="eg-all" transform={`translate(0 ${SHIFT})`}>
      <path className="eg-ground" d={ground} />
      <ellipse className="eg-shadow" cx={shadow.cx} cy={shadow.cy} rx={shadow.rx} ry={shadow.ry} fill={`url(#${gid})`} />
      <path className="eg-thread" d={thread} />
      {LAYERS.map((_, i) => {
        const c = capa(i);
        const roof = c.kind === 'roof';
        return (
          <g className="eg-lay" data-i={i} key={i}>
            <path className="eg-fl eg-l eg-s" d={c.slab.l} />
            <path className="eg-fl eg-r eg-s" d={c.slab.r} />
            <path className="eg-fl eg-t" d={c.wall.t} />
            <path className="eg-fl eg-l" d={c.wall.l} />
            <path className="eg-fl eg-r" d={c.wall.r} />
            <path className="eg-dn eg-l eg-s" d={c.slab.l} />
            <path className="eg-dn eg-r eg-s" d={c.slab.r} />
            <path className="eg-dn eg-t" d={c.wall.t} />
            <path className="eg-dn eg-l" d={c.wall.l} style={pinta('l')} />
            <path className="eg-dn eg-r" d={c.wall.r} style={pinta('r')} />
            {c.core && <>
              <path className="eg-core eg-t" d={c.core.t} /><path className="eg-core eg-l" d={c.core.l} /><path className="eg-core eg-r" d={c.core.r} />
            </>}
            <g className="eg-ln">{paths(c.planks)}</g>
            {!roof && <g className="eg-wn">{paths(c.openings)}</g>}
            {!roof && <g className="eg-glass">{c.openings.map((d, k) => <path d={d} key={k} style={pinta('v')} />)}</g>}
            {!roof && <g className="eg-lit">{paths(c.openings.filter((_, k) => (detalle ? (k + i) % 3 === 0 : (k + i) % 3 !== 0)))}</g>}
            {c.balcony.length > 0 && <g className="eg-bal">{paths(c.balcony)}{c.glass.map((d, k) => <path d={d} key={`g${k}`} style={pinta('b')} />)}</g>}
            {detalle && !roof && <g className="eg-det">{paths(c.mullions)}</g>}
            {detalle && c.rails.length > 0 && <g className="eg-hand">{paths(c.rails)}</g>}
            {c.blocks.length > 0 && <g className="eg-bx">{paths(c.blocks)}</g>}
            {roof && <g className="eg-rl">{paths(c.rail)}</g>}
            {!roof && <g className="eg-pc eg-pc-w">{paths(c.openings)}</g>}
            {c.glass.length > 0 && <g className="eg-pc eg-pc-bl">{paths(c.glass)}</g>}
            {c.blocks.length > 0 && <g className="eg-pc eg-pc-b">{paths(c.blocks)}</g>}
            {roof && <g className="eg-pc eg-pc-r">{paths(c.rail)}</g>}
            <g className="eg-lb" aria-hidden="true">
              <text x={4} y={c.label.y + 5}>{names[i]}</text>
              <path d={`M36 ${c.label.y}L${c.label.x - 5} ${c.label.y}`} />
            </g>
          </g>
        );
      })}
      </g>
    </svg>
  );
}
