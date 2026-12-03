'use client';
import { forwardRef, useEffect, useMemo, useRef } from 'react';
import { BLD_W, BLD_X0, FLOORS, levelBox, levelInner } from '@/lib/building';
import { useI18n } from '@/i18n/I18nProvider';
import { useBuildingText } from './BuildingSVG';
import './building3d.css';

/** Medidas en unidades del corte (1 unidad = 1 px antes de escalar). */
const W = BLD_W, D = 170, SLAB = 8, COL = 12, TOP = 110, BOTTOM = 938;

type Css = React.CSSProperties & Record<`--${string}`, string | number>;

/**
 * Caja 3D: un contenedor y sus seis caras (<i>). La clase da el material; cada cara lleva su
 * sombreado (.tp arriba, .ft frente, .rt derecha…) para que la luz venga de arriba a la izquierda.
 */
function Box({ x, y, z = 0, w, h, d, cls, faces = 'ft bk lt rt tp bt' }: {
  x: number; y: number; z?: number; w: number; h: number; d: number; cls: string; faces?: string;
}) {
  const style: Css = { left: x, top: y, width: w, height: h, '--bw': `${w}px`, '--bh': `${h}px`, '--bd': `${d}px`, transform: `translateZ(${z}px)` };
  return (
    <b className={`bx ${cls}`} style={style}>
      {faces.split(' ').map((f) => <i key={f} className={f} />)}
    </b>
  );
}

/**
 * El edificio de quiénes somos en 3D, hecho con CSS 3D (sin WebGL), como una maqueta abierta adelante:
 * losas con espesor, columnas, medianera, fachada vidriada, balcón en voladizo y azotea con tanque.
 * Los productos de cada piso salen del corte (lib/building.ts) y se paran adentro, delante de la pared
 * del fondo, con las mismas clases (.fl, .room, .hs) que el dibujo plano.
 */
export const Building3D = forwardRef<HTMLDivElement, { className?: string }>(function Building3D({ className = '' }, ref) {
  const { t: { building: t } } = useI18n();
  const tx = useBuildingText();
  const stage = useRef<HTMLDivElement>(null);

  const levels = useMemo(() => Array.from({ length: 9 }, (_, n) => {
    const { y0, y1 } = levelBox(n);
    return {
      n, y0, h: y1 - y0, svg: n < 8 ? levelInner(n, tx) : '',
      amb: FLOORS.find((f) => f.nivel === n)?.amb ?? 'roof',
      name: n === 0 ? tx.ground : n === 8 ? tx.roof : tx.floor(n),
    };
  }), [tx]);

  // Escala para que el edificio entre en el espacio disponible
  useEffect(() => {
    const el = stage.current!;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      el.style.setProperty('--s', String(Math.min(height / 1010, width / 800)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`b3d ${className}`} role="img" aria-label={t.aria}
      ref={(el) => { stage.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }}>
      <div className="b3-rig" style={{ '--w': `${W}px`, '--h': `${BOTTOM - TOP}px`, '--d': `${D}px` } as Css}>
        <i className="b3-ground" />
        <i className="b3-shadow" />
        {levels.map(({ n, y0, h, svg, amb, name }) => {
          const room = h - SLAB; // alto libre del piso
          return (
            <div key={n} className={`b3-fl a-${amb}${n === 8 ? ' roof' : ''}`} data-n={n} style={{ top: y0 - TOP, height: h, '--fh': `${h}px`, '--rh': `${room}px` } as Css}>
              {/* Losa con espesor: arriba el solado del piso, abajo el cielorraso del piso de abajo, con su luz */}
              <Box x={0} y={room} w={W} h={SLAB} d={D} cls="slab" />
              {n < 8 ? (
                <>
                  <i className="b3-bk" />
                  <svg className="bld up b3-prod" viewBox={`${BLD_X0} ${y0} ${W} ${h}`} width={W} height={h} aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: svg }} />
                  <i className="b3-med" />
                  <i className="b3-fac" />
                  <Box x={0} y={0} z={D / 2 - COL / 2} w={COL} h={room} d={COL} cls="col" faces="ft lt rt" />
                  <Box x={W - COL} y={0} z={D / 2 - COL / 2} w={COL} h={room} d={COL} cls="col" faces="ft lt rt" />
                  <Box x={W - COL} y={0} z={-D / 2 + COL / 2} w={COL} h={room} d={COL} cls="col" faces="ft rt" />
                </>
              ) : (
                <>
                  {/* Azotea: parapeto, sala de máquinas y tanque de agua */}
                  <Box x={0} y={room - 18} z={D / 2 - 4} w={W} h={18} d={8} cls="par" faces="ft tp bk" />
                  <Box x={0} y={room - 18} z={-D / 2 + 4} w={W} h={18} d={8} cls="par" faces="ft tp" />
                  <Box x={0} y={room - 18} w={8} h={18} d={D} cls="par" faces="rt lt tp" />
                  <Box x={W - 8} y={room - 18} w={8} h={18} d={D} cls="par" faces="rt lt tp" />
                  <Box x={300} y={room - 44} z={-30} w={110} h={44} d={80} cls="sm" faces="ft rt tp" />
                  <Box x={318} y={room - 78} z={-30} w={74} h={34} d={56} cls="tank" faces="ft rt tp" />
                  <Box x={90} y={room - 16} z={10} w={70} h={16} d={50} cls="sm" faces="ft rt tp" />
                </>
              )}
              {n === 1 && (
                /* Balcón en voladizo sobre la fachada: losa con deck de madera y baranda de vidrio con pasamanos */
                <b className="b3-bal" style={{ left: W, top: room } as Css}>
                  <Box x={0} y={0} w={70} h={SLAB} d={140} cls="deck" faces="ft rt bk tp bt" />
                  <i className="gl f" /><i className="gl b" /><i className="gl s" />
                  <Box x={0} y={-38} z={70 - 2} w={70} h={3} d={4} cls="rail" faces="ft tp rt" />
                  <Box x={0} y={-38} z={-70 + 2} w={70} h={3} d={4} cls="rail" faces="ft tp rt" />
                  <Box x={68} y={-38} w={4} h={3} d={140} cls="rail" faces="ft tp rt" />
                  {[-70, -23, 23, 70].map((z) => <Box key={z} x={66} y={-38} z={z === 70 ? 68 : z === -70 ? -68 : z} w={4} h={38} d={4} cls="post" faces="ft rt" />)}
                </b>
              )}
              {n === 0 && (
                /* Alero de vidrio sobre el acceso, con tensores */
                <b className="b3-alero" style={{ left: W, top: 24 } as Css}>
                  <Box x={0} y={0} w={60} h={3} d={130} cls="alero" faces="ft rt tp bt" />
                  <i className="tie f" /><i className="tie b" />
                </b>
              )}
              <span className="b3-lv" aria-hidden="true">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});
