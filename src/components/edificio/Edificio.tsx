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
export function Edificio() {
  const { t: { home: { buildingAria }, building: tb } } = useI18n();
  const gid = `eg-sombra-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const names = [tb.ground, ...Array.from({ length: LAYERS.length - 2 }, (_, k) => tb.floor(k + 1)), tb.roof];

  return (
    <svg className="eg" viewBox={`0 ${VB.y0} ${VB.w} ${VB.h}`} role="img" aria-label={buildingAria} preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id={gid}>
          <stop offset="0" stopColor="#000" stopOpacity=".62" />
          <stop offset=".6" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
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
            <path className="eg-dn eg-l" d={c.wall.l} />
            <path className="eg-dn eg-r" d={c.wall.r} />
            {c.core && <>
              <path className="eg-core eg-t" d={c.core.t} /><path className="eg-core eg-l" d={c.core.l} /><path className="eg-core eg-r" d={c.core.r} />
            </>}
            <g className="eg-ln">{paths(c.planks)}</g>
            {!roof && <g className="eg-wn">{paths(c.openings)}</g>}
            {!roof && <g className="eg-glass">{paths(c.openings)}</g>}
            {!roof && <g className="eg-lit">{paths(c.openings.filter((_, k) => (k + i) % 3 !== 0))}</g>}
            {c.balcony.length > 0 && <g className="eg-bal">{paths([...c.balcony, ...c.glass])}</g>}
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
