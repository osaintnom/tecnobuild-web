'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AMBIENTES, type AmbId } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { floorsLabel } from '@/lib/building';
import { Building3D } from '@/components/Building3D';
import { ScrollTrigger, useGSAP, gsap, MQ_PIN } from '@/lib/motion';

/**
 * El edificio en quiénes somos, en 3D: solo para mostrar. Al bajar se arma piso por piso y cada piso
 * aparece con sus productos ya marcados (el último, con glow). Invita a armar la cotización en el
 * catálogo, donde es interactivo.
 */
export function BuildingShowcase() {
  const ref = useRef<HTMLElement>(null);
  const bldRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<AmbId | undefined>();
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);
  const router = useRouter();
  const { t: { showcase: t, common, building: tb }, href, cat: ct } = useI18n();

  /** Rótulo que sigue al puntero sobre un producto. */
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = (e.target as Element).closest<HTMLElement>('.hs3[data-catg]');
    if (!el) { setTip(null); return; }
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ text: ct.categoria(el.dataset.catg!), x: e.clientX - r.left, y: e.clientY - r.top });
  }

  useGSAP(() => {
    const floors = [...bldRef.current!.querySelectorAll<HTMLDivElement>('.b3-fl')];
    const build = (p: number) => {
      // Los pisos se levantan de abajo hacia arriba (la azotea es el último grupo); termina al 85 %
      const k = Math.min(floors.length, Math.floor((p / 0.85) * floors.length + 0.0001));
      floors.forEach((f, i) => { f.classList.toggle('on', i < k); f.classList.toggle('cur', i === k - 1); });
      // La categoría del último piso agregado se marca en la lista
      const room = floors[k - 1]?.querySelector<SVGGElement>('.room');
      setCat((room?.dataset.cat as AmbId | undefined) ?? undefined);
    };
    const mm = gsap.matchMedia();
    mm.add(MQ_PIN, () => {
      bldRef.current!.classList.add('build');
      // Además, el edificio gira de a poco mientras se arma
      const turn = (p: number) => bldRef.current?.style.setProperty('--ry', `${-36 + 18 * p}deg`);
      const st = ScrollTrigger.create({
        trigger: ref.current, start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => { build(progress); turn(progress); },
        onRefresh: ({ progress }) => { build(progress); turn(progress); },
      });
      return () => { st.kill(); bldRef.current?.classList.remove('build'); bldRef.current?.style.removeProperty('--ry'); setCat(undefined); };
    });
  }, { scope: ref });

  return (
    <section className="pin showcase" id="edificio" data-tone="light" data-ch="edificio" style={{ '--pin-h': '200vh' } as React.CSSProperties} ref={ref}>
      <div className="pin-stick">
        <div className="wrap sc-grid">
          {/* Fuera de los productos, el edificio lleva al catálogo; con teclado, el botón de la sección */}
          <div className="sc-stage" onPointerMove={onMove} onPointerLeave={() => setTip(null)}
            onClick={(e) => { if (!(e.target as Element).closest('a')) router.push(href('catalog')); }}>
            <Building3D ref={bldRef} catalogHref={href('catalog')} />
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
