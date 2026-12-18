'use client';
import { forwardRef, memo, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { BLD_W, FLOORS, PUBLICADAS, levelBox } from '@/lib/building';
import { useI18n } from '@/i18n/I18nProvider';
import { useBuildingText } from './BuildingSVG';
import { Box, sceneItems, type BoxProps } from './Building3DScenes';
import './building3d.css';

/** Medidas en unidades del corte (1 unidad = 1 px antes de escalar). */
const W = BLD_W, D = 170, SLAB = 8, COL = 12, TOP = 110, BOTTOM = 938;

type Css = React.CSSProperties & Record<`--${string}`, string | number>;

/**
 * El edificio de quiénes somos en 3D, hecho con CSS 3D (sin WebGL), como una maqueta abierta adelante:
 * losas con espesor, columnas, medianera, fachada vidriada, balcón en voladizo y azotea con tanque.
 * Los productos de cada piso son volúmenes (Building3DScenes.tsx) con las categorías del corte.
 */
/**
 * Sombras de contacto: cada volumen apoyado en el piso deja una sombra difusa en el solado (asoma adelante
 * y a la derecha, porque la vista es casi de frente) y, si está contra la pared del fondo, otra en la pared.
 * Paneles finos (alfombras, cuadros, revestimientos) no hacen sombra.
 */
function Shadows({ boxes, room, whole }: { boxes: BoxProps[]; room: number; whole?: boolean }) {
  const solid = boxes.filter((b) => !b.rz && Math.min(b.w, b.d) > 2 && b.h >= 2);
  // Un producto es una pieza: una sombra para todo (si no, cada pata dejaba la suya)
  const parts: BoxProps[] = whole && solid.length
    ? (() => {
      const x0 = Math.min(...solid.map((b) => b.x)), x1 = Math.max(...solid.map((b) => b.x + b.w));
      const z0 = Math.min(...solid.map((b) => (b.z ?? 0) - b.d / 2)), z1 = Math.max(...solid.map((b) => (b.z ?? 0) + b.d / 2));
      const y0 = Math.min(...solid.map((b) => b.y));
      const grounded = boxes.some((b) => Math.abs(b.y + b.h - room) < 0.8);
      return [{ x: x0, y: y0, w: x1 - x0, h: grounded ? room - y0 : 0, d: z1 - z0, z: (z0 + z1) / 2, cls: '' }];
    })()
    : solid.filter((b) => Math.min(b.w, b.d) >= 6);
  return (
    <>
      {parts.flatMap((b, i) => {
        if (b.h < 4) return [];
        const z = b.z ?? 0, out: React.ReactNode[] = [];
        // Plantas: la sombra es la de la maceta, no la del follaje
        const w = b.cls.startsWith('plant') ? b.w * 0.5 : b.w, x = b.x + (b.w - w) / 2, d = b.cls.startsWith('plant') ? b.d * 0.5 : b.d;
        if (Math.abs(b.y + b.h - room) < 0.8) {
          const plant = b.cls.startsWith('plant');
          const p = plant ? 5 : Math.min(24, 8 + Math.min(b.h, 60) * 0.24);
          const dx = plant ? 2 : 5, dz = plant ? 2 : p * 0.45;
          out.push(<i key={`f${i}`} className="cs" style={{ left: x - p + dx, top: room - (d + 2 * p) / 2, width: w + 2 * p, height: d + 2 * p, transform: `translateZ(${z + dz}px) translateY(-1px) rotateX(90deg)` }} />);
        }
        if (z - d / 2 <= -D / 2 + 3 && b.h >= 8 && !b.cls.startsWith('plant')) {
          out.push(<i key={`w${i}`} className="ws" style={{ left: x + 3, top: b.y + 4, width: w + 8, height: Math.min(b.h + 6, room - b.y - 4), transform: `translateZ(${-D / 2 + 0.6}px)` }} />);
        }
        return out;
      })}
    </>
  );
}

interface Props {
  className?: string;
  /** Si está, cada producto es un enlace a su categoría en el catálogo (filtrada con ?cat=, ya en los resultados). */
  catalogHref?: string;
}

/** Producto: enlace a su categoría, o grupo sin enlace. Fuera del orden de tabulación: el botón de la sección lleva al catálogo. */
function Product({ catg, catalogHref, children }: { catg: string; catalogHref?: string; children: React.ReactNode }) {
  // Categoría sin familias publicadas: queda dibujada como contexto, sin enlace.
  if (!PUBLICADAS.has(catg)) return <b className="ctx3">{children}</b>;
  return catalogHref
    ? <Link className="hs3" href={`${catalogHref}?cat=${encodeURIComponent(catg)}#cat-results`} data-catg={catg} tabIndex={-1} prefetch={false}>{children}</Link>
    : <b className="hs3" data-catg={catg}>{children}</b>;
}

export const Building3D = memo(forwardRef<HTMLDivElement, Props>(function Building3D({ className = '', catalogHref }, ref) {
  const { t: { building: t } } = useI18n();
  const tx = useBuildingText();
  const stage = useRef<HTMLDivElement>(null);

  const levels = useMemo(() => Array.from({ length: 9 }, (_, n) => {
    const { y0, y1 } = levelBox(n);
    return {
      n, y0, h: y1 - y0, items: n < 8 ? sceneItems(n, y1 - y0 - SLAB, D) : [],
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
    <div className={`b3d${catalogHref ? ' links' : ''} ${className}`} role="img" aria-label={t.aria}
      ref={(el) => { stage.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }}>
      <div className="b3-rig" style={{ '--w': `${W}px`, '--h': `${BOTTOM - TOP}px`, '--d': `${D}px` } as Css}>
        <i className="b3-ground" />
        <i className="b3-shadow" />
        {levels.map(({ n, y0, h, items, amb, name }) => {
          const room = h - SLAB; // alto libre del piso
          return (
            <div key={n} className={`b3-fl a-${amb}${n === 8 ? ' roof' : ''}`} data-n={n} style={{ top: y0 - TOP, height: h, '--fh': `${h}px`, '--rh': `${room}px` } as Css}>
              {/* Losa con espesor: arriba el solado del piso, abajo el cielorraso del piso de abajo, con su luz */}
              <Box x={0} y={room} w={W} h={SLAB} d={D} cls="slab" />
              {n < 8 ? (
                <>
                  <i className="b3-bk" />
                  {/* Productos en volumen; .room y data-catg como en el corte plano */}
                  <b className="room" data-cat={amb}>
                    {items.map((it, i) => <Shadows key={`s${i}`} boxes={it.boxes} room={room} whole={!!it.catg} />)}
                    {items.map((it, i) => it.catg
                      ? <Product key={i} catg={it.catg} catalogHref={catalogHref}>{it.boxes.map((bx, j) => <Box key={j} {...bx} />)}</Product>
                      : <b key={i} className="ctx3">{it.boxes.map((bx, j) => <Box key={j} {...bx} />)}</b>)}
                  </b>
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
                <b className="b3-bal" style={{ left: W, top: room } as Css}><Product catg="Barandas de vidrio" catalogHref={catalogHref}>
                  <Box x={0} y={0} w={70} h={SLAB} d={140} cls="deck" faces="ft rt bk tp bt" />
                  <i className="gl f" /><i className="gl b" /><i className="gl s" />
                  <Box x={0} y={-38} z={70 - 2} w={70} h={3} d={4} cls="rail" faces="ft tp rt" />
                  <Box x={0} y={-38} z={-70 + 2} w={70} h={3} d={4} cls="rail" faces="ft tp rt" />
                  <Box x={68} y={-38} w={4} h={3} d={140} cls="rail" faces="ft tp rt" />
                  {[-70, -23, 23, 70].map((z) => <Box key={z} x={66} y={-38} z={z === 70 ? 68 : z === -70 ? -68 : z} w={4} h={38} d={4} cls="post" faces="ft rt" />)}
                </Product></b>
              )}
              {n === 0 && (
                /* Alero de vidrio sobre el acceso, con tensores */
                <b className="b3-alero" style={{ left: W, top: 24 } as Css}><Product catg="Fachadas y aleros de vidrio" catalogHref={catalogHref}>
                  <Box x={0} y={0} w={60} h={3} d={130} cls="alero" faces="ft rt tp bt" />
                  <i className="tie f" /><i className="tie b" />
                </Product></b>
              )}
              <span className="b3-lv" aria-hidden="true">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}));
