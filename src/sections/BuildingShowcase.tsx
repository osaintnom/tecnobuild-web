'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AMBIENTES, type AmbId } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { FLOORS, floorsLabel } from '@/lib/building';
import { Building3D } from '@/components/Building3D';
import { useBuildingText } from '@/components/BuildingSVG';
import type { BuildingCtrl } from '@/components/BuildingGL';
import { ScrollTrigger, useGSAP, gsap, MQ_PIN } from '@/lib/motion';

// El edificio en WebGL se baja aparte, solo en desktop y cuando la sección está cerca
const BuildingGL = dynamic(() => import('@/components/BuildingGL'), { ssr: false });

const LEVELS = 9, RY0 = -26;

function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

/**
 * El edificio en quiénes somos, en 3D (WebGL; sin WebGL, la versión en CSS). Al bajar se arma piso por
 * piso. Cada producto se ilumina al pasar y lleva a su categoría en el catálogo; el resto del edificio,
 * al catálogo.
 */
export function BuildingShowcase() {
  const ref = useRef<HTMLElement>(null);
  const bldRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<AmbId | undefined>();
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);
  const [mode, setMode] = useState<'gl' | 'css' | null>(null);
  const [near, setNear] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<BuildingCtrl>({ k: LEVELS, ry: RY0 });
  const router = useRouter();
  const { t: { showcase: t, common, building: tb }, href, cat: ct } = useI18n();
  const tx = useBuildingText();
  const names = Array.from({ length: LEVELS }, (_, n) => (n === 0 ? tx.ground : n === 8 ? tx.roof : tx.floor(n)));

  // En mobile el edificio no se muestra; en desktop, WebGL si hay y, si no, CSS
  useEffect(() => {
    if (!matchMedia('(min-width: 761px)').matches) return;
    setMode(hasWebGL() ? 'gl' : 'css');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '1200px 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const pick = useCallback((catg: string | null) => {
    router.push(catg ? `${href('catalog')}?cat=${encodeURIComponent(catg)}#cat-results` : href('catalog'));
  }, [router, href]);

  const hover = useCallback((catg: string | null, x: number, y: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    setTip(catg && r ? { text: ct.categoria(catg), x: x - r.left, y: y - r.top } : null);
    if (stageRef.current) stageRef.current.style.cursor = 'pointer';
  }, [ct]);

  /** Rótulo que sigue al puntero sobre un producto. */
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = (e.target as Element).closest<HTMLElement>('.hs3[data-catg]');
    if (!el) { setTip(null); return; }
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ text: ct.categoria(el.dataset.catg!), x: e.clientX - r.left, y: e.clientY - r.top });
  }

  useGSAP(() => {
    const build = (p: number) => {
      // Los pisos se levantan de abajo hacia arriba (la azotea es el último); termina al 85 %
      const k = Math.min(LEVELS, Math.floor((p / 0.85) * LEVELS + 0.0001));
      ctrl.current.k = k;
      bldRef.current?.classList.add('build');
      bldRef.current?.querySelectorAll<HTMLDivElement>('.b3-fl').forEach((f, i) => { f.classList.toggle('on', i < k); f.classList.toggle('cur', i === k - 1); });
      // La categoría del último piso agregado se marca en la lista
      setCat(FLOORS.find((f) => f.nivel === k - 1)?.amb);
      ctrl.current.invalidate?.();
    };
    const mm = gsap.matchMedia();
    mm.add(MQ_PIN, () => {
      // Además, el edificio gira de a poco mientras se arma
      const turn = (p: number) => { ctrl.current.ry = -36 + 18 * p; bldRef.current?.style.setProperty('--ry', `${ctrl.current.ry}deg`); };
      const st = ScrollTrigger.create({
        trigger: ref.current, start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => { build(progress); turn(progress); },
        onRefresh: ({ progress }) => { build(progress); turn(progress); },
      });
      return () => {
        st.kill(); bldRef.current?.classList.remove('build'); bldRef.current?.style.removeProperty('--ry'); setCat(undefined);
        ctrl.current.k = LEVELS; ctrl.current.ry = RY0; ctrl.current.invalidate?.();
      };
    });
  }, { scope: ref });

  return (
    <section className="pin showcase" id="edificio" data-tone="light" data-ch="edificio" style={{ '--pin-h': '200vh' } as React.CSSProperties} ref={ref}>
      <div className="pin-stick">
        <div className="wrap sc-grid">
          {/* Fuera de los productos, el edificio lleva al catálogo; con teclado, el botón de la sección */}
          <div className="sc-stage" ref={stageRef} onPointerLeave={() => setTip(null)}
            {...(mode === 'css' ? { onPointerMove: onMove, onClick: (e: React.MouseEvent) => { if (!(e.target as Element).closest('a')) pick(null); } } : {})}>
            {mode === 'gl' && near && <BuildingGL ctrl={ctrl} names={names} onHover={hover} onPick={pick} />}
            {mode === 'css' && <Building3D ref={bldRef} catalogHref={href('catalog')} />}
            {tip && <span className="sc-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">{tip.text}<b>→</b></span>}
          </div>
          <div className="sc-text">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2">{t.title}</h2>
            <p className="lead">{t.lead}</p>
            <ul className="sc-cats">
              {AMBIENTES.map((c) => (
                <li key={c.id} className={cat === c.id ? 'on' : undefined}>
                  <span>{ct.amb(c.id).nombre}</span><small>{floorsLabel(c.id, tb, common.and)}</small>
                </li>
              ))}
            </ul>
            <div className="sc-cta">
              <Link className="btn btn-primary" href={href('catalog')}>{t.cta}</Link>
              <span className="price">{common.priceOnRequest}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
