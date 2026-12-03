'use client';
import { forwardRef, useEffect, useMemo, useRef } from 'react';
import { BLD_W, BLD_X0, levelBox, levelInner } from '@/lib/building';
import { useI18n } from '@/i18n/I18nProvider';
import { useBuildingText } from './BuildingSVG';

/** Profundidad de la planta y alto total (de la azotea al terreno), en unidades del corte. */
const D = 170, TOP = 110, BOTTOM = 938;
/** El balcón y el alero salen de la fachada: van en un plano aparte, al medio de la planta. */
const OUT_X = BLD_X0 + BLD_W, OUT_W = 72;

/**
 * El edificio de quiénes somos en 3D, hecho con CSS 3D (sin WebGL): una caja por nivel, abierta
 * adelante como una maqueta. Cada nivel lleva su parte del corte (lib/building.ts) en la pared del
 * fondo, con los mismos productos y clases (.fl, .room, .hs) que el dibujo plano.
 */
export const Building3D = forwardRef<HTMLDivElement, { className?: string }>(function Building3D({ className = '' }, ref) {
  const { t: { building: t } } = useI18n();
  const tx = useBuildingText();
  const stage = useRef<HTMLDivElement>(null);

  const levels = useMemo(() => Array.from({ length: 9 }, (_, n) => {
    const { y0, y1 } = levelBox(n);
    return { n, y0, h: y1 - y0, svg: levelInner(n, tx), name: n === 0 ? tx.ground : n === 8 ? tx.roof : tx.floor(n) };
  }), [tx]);

  // Escala para que el edificio entre en el espacio disponible
  useEffect(() => {
    const el = stage.current!;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      el.style.setProperty('--s', String(Math.min(height / 1000, width / 760)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`b3d ${className}`} role="img" aria-label={t.aria}
      ref={(el) => { stage.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }}>
      <div className="b3-rig" style={{ '--w': `${BLD_W}px`, '--h': `${BOTTOM - TOP}px`, '--d': `${D}px` } as React.CSSProperties}>
        <i className="b3-ground" />
        {levels.map(({ n, y0, h, svg, name }) => (
          <div key={n} className={`b3-fl${n === 8 ? ' roof' : ''}`} style={{ top: y0 - TOP, height: h, '--fh': `${h}px` } as React.CSSProperties}>
            <svg className="bld up b3-back" viewBox={`${BLD_X0} ${y0} ${BLD_W} ${h}`} width={BLD_W} height={h} aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: svg }} />
            {n <= 1 && (
              <svg className="bld up b3-out" viewBox={`${OUT_X} ${y0} ${OUT_W} ${h}`} width={OUT_W} height={h} aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: svg }} />
            )}
            <i className="b3-floor" />
            <i className="b3-side l" />
            <i className="b3-side r" />
            <i className="b3-edge" />
            <i className="b3-col l" />
            <i className="b3-col r" />
            <span className="b3-lv" aria-hidden="true">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
