'use client';
import { useRef, type CSSProperties } from 'react';
import { useGSAP, gsap, ScrollTrigger, MQ_ANIM, clamp } from '@/lib/motion';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';
import './flujo.css';

/**
 * Bloque 3 · De la fábrica a la obra (pedido del usuario, 18/12/2026; idea tomada de la conexión China–Argentina de la rama
 * rediseno). A la izquierda una fábrica que produce (humo, prensa, paneles que salen por la cinta); a la derecha una obra que
 * va tomando forma (la grúa sube un panel y se van colocando vidrios y barandas, piso por piso); entre las dos, el hilo naranja
 * por donde viajan paneles de vidrio, perfiles de aluminio y barandas. Sin avisos por etapa y sin plazos.
 * Solo transform y opacity. Sin JS o con «reducir movimiento» queda quieto: la obra terminada y las piezas repartidas en el hilo.
 * Desde 900 px el hilo va en horizontal; por debajo, en vertical (fábrica arriba, obra abajo). El bucle se pausa fuera de pantalla.
 */
type Pieza = 'vidrio' | 'perfil' | 'baranda';
const PIEZAS: Pieza[] = ['vidrio', 'perfil', 'baranda', 'vidrio', 'perfil', 'baranda'];
const SEGUNDOS = 14;  // un viaje completo por el hilo
const FADE = 0.1;     // fracción del hilo en que aparecen y se van
const MQ_HORIZONTAL = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
const MQ_VERTICAL = '(max-width: 899px) and (prefers-reduced-motion: no-preference)';

const TRAZOS: Record<Pieza, string> = {
  // panel de vidrio con dos reflejos
  vidrio: 'M6 3h12v18H6zM9 8l4-3M9 13l6-5',
  // perfil de aluminio (sección en U con aletas)
  perfil: 'M4 7h4v10h8V7h4M8 7v-2M16 7v-2M4 7v3M20 7v3',
  // baranda: pasamanos, parantes y vidrio
  baranda: 'M3 7h18M5 7v12M19 7v12M12 7v12M7 10h3v7H7zM14 10h3v7h-3z',
};

function PiezaIco({ id }: { id: Pieza }) {
  return (
    <svg className="fo-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d={TRAZOS[id]} />
    </svg>
  );
}

/** Fábrica de techo en diente de sierra, chimenea con humo, prensa y cinta que saca paneles por la puerta. */
function Fabrica() {
  return (
    <svg className="fo-svg" viewBox="0 0 240 200" aria-hidden="true" focusable="false">
      <path className="fo-ground" d="M0 186h240" />
      {/* nave */}
      <path className="fo-ln" d="M12 186V84l36-28v28l36-28v28l36-28v28l36-28v28h8v102" />
      <path className="fo-glass" d="M12 84l36-28v28zM48 84l36-28v28zM84 84l36-28v28zM120 84l36-28v28z" />
      {/* chimenea y humo */}
      <path className="fo-ln" d="M134 70V26h12v42" />
      <g className="fo-humo">
        <circle cx="140" cy="16" r="5" /><circle cx="148" cy="8" r="4" /><circle cx="134" cy="6" r="3" />
      </g>
      {/* prensa dentro de la nave */}
      <path className="fo-ln fo-thin" d="M44 108h56M50 108v44M94 108v44M40 160h64" />
      <g className="fo-prensa"><path className="fo-ln" d="M64 112h16v14H64zM72 108v4" /></g>
      <rect className="fo-pieza-in" x="60" y="150" width="24" height="6" />
      {/* puerta y cinta hacia afuera */}
      <path className="fo-ln" d="M164 186v-44h-26v44" />
      <path className="fo-belt" d="M120 178h120" />
      <g className="fo-rodillos">{[128, 150, 172, 194, 216, 238].map((x) => <circle key={x} cx={x} cy="182" r="3" />)}</g>
      <g className="fo-cinta">
        {[0, 1, 2].map((i) => (
          <rect className="fo-panel" key={i} x={150 + i * 30} y="160" width="14" height="18" />
        ))}
      </g>
    </svg>
  );
}

/** Obra: estructura de cinco pisos, grúa que sube un panel, y vidrios y barandas que se van colocando piso por piso. */
const PISOS = 5, BAHIAS = 3, X0 = 40, ANCHO = 40, ALTO = 24, PISO0 = 186;
function Obra() {
  const celdas = [];
  for (let p = 0; p < PISOS; p++) {
    for (let b = 0; b < BAHIAS; b++) {
      const x = X0 + b * ANCHO, y = PISO0 - (p + 1) * ALTO;
      celdas.push(<rect className="fo-cell" key={`${p}-${b}`} x={x + 5} y={y + 4} width={ANCHO - 10} height={ALTO - 6} />);
    }
  }
  const barandas = Array.from({ length: PISOS - 1 }, (_, i) => {
    const y = PISO0 - (i + 2) * ALTO;
    return <path className="fo-rail" key={i} d={`M${X0 - 12} ${y}v-9h12M${X0 - 8} ${y}v-9M${X0 - 4} ${y}v-9`} />;
  });
  return (
    <svg className="fo-svg" viewBox="0 0 240 200" aria-hidden="true" focusable="false">
      <path className="fo-ground" d="M0 186h240" />
      {/* losas y columnas */}
      <path className="fo-ln" d={Array.from({ length: PISOS + 1 }, (_, i) => `M${X0 - 12} ${PISO0 - i * ALTO}h${BAHIAS * ANCHO + 12}`).join('')} />
      <path className="fo-ln fo-thin" d={Array.from({ length: BAHIAS + 1 }, (_, i) => `M${X0 + i * ANCHO} ${PISO0}V${PISO0 - PISOS * ALTO}`).join('')} />
      <g className="fo-cells">{celdas}</g>
      <g className="fo-rails">{barandas}</g>
      {/* grúa */}
      <path className="fo-ln fo-thin" d="M200 186V22M206 186V22M200 40l6-10M200 60l6-10M200 80l6-10M200 100l6-10M200 120l6-10M200 140l6-10M200 160l6-10M200 180l6-10" />
      <path className="fo-ln" d="M118 22h112M196 22l7-12 7 12M230 22v8h-8v-8" />
      <g className="fo-carro">
        <path className="fo-ln" d="M146 22v4h10v-4" />
        <path className="fo-cable" d="M151 26v40" />
        <g className="fo-carga"><path className="fo-hook" d="M151 66v4" /><rect className="fo-panel" x="144" y="70" width="14" height="18" /></g>
      </g>
    </svg>
  );
}

export function FabricaObra() {
  const ref = useRef<HTMLDivElement>(null);
  const { t: { home: { route: t } } } = useI18n();

  useGSAP(() => {
    const root = ref.current!;
    const mm = gsap.matchMedia();

    // Fábrica y obra: bucles que solo corren con movimiento y mientras se ven.
    mm.add(MQ_ANIM, () => {
      const loops: gsap.core.Animation[] = [];
      const q = gsap.utils.selector(root);

      // Humo: sube, crece y se desvanece; cada bocanada desfasada.
      q('.fo-humo circle').forEach((c, i) => {
        gsap.set(c, { transformOrigin: '50% 50%' });
        loops.push(gsap.timeline({ repeat: -1, delay: i * 0.8 })
          .fromTo(c, { y: 10, scale: 0.6, autoAlpha: 0 }, { y: -8, scale: 1.3, duration: 2.4, ease: 'sine.out' })
          .to(c, { autoAlpha: 0.7, duration: 0.8 }, 0)
          .to(c, { autoAlpha: 0, duration: 1.2 }, 1.2));
      });
      // Prensa: baja, marca la pieza y sube.
      loops.push(gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(q('.fo-prensa'), { y: 22, duration: 0.5, ease: 'power2.in' })
        .to(q('.fo-pieza-in'), { autoAlpha: 0.35, duration: 0.15 }, '<0.45')
        .to(q('.fo-prensa'), { y: 0, duration: 0.7, ease: 'power2.out' })
        .to(q('.fo-pieza-in'), { autoAlpha: 1, duration: 0.3 }, '<'));
      // Cinta: los paneles salen por la puerta y se van hacia el hilo.
      q('.fo-cinta .fo-panel').forEach((p, i) => {
        loops.push(gsap.timeline({ repeat: -1, delay: i * 1.5 })
          .fromTo(p, { x: -8 - i * 30, autoAlpha: 0 }, { x: 92 - i * 30, duration: 4.5, ease: 'none' })
          .to(p, { autoAlpha: 1, duration: 0.5 }, 0)
          .to(p, { autoAlpha: 0, duration: 0.6 }, 3.9));
      });
      gsap.set(q('.fo-cable'), { transformOrigin: '50% 0%' });
      // Obra: la grúa sube un panel; los vidrios y las barandas se colocan piso por piso; al terminar, vuelve a empezar.
      loops.push(gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 })
        .fromTo(q('.fo-carga'), { y: 90 }, { y: 0, duration: 2.6, ease: 'power1.inOut' })
        .fromTo(q('.fo-cable'), { scaleY: 3.25 }, { scaleY: 1, duration: 2.6, ease: 'power1.inOut' }, 0)
        .fromTo(q('.fo-carro'), { x: 0 }, { x: -24, duration: 1.4, ease: 'power1.inOut' }));
      loops.push(gsap.timeline({ repeat: -1, repeatDelay: 0.2 })
        .from(q('.fo-cell'), { autoAlpha: 0, duration: 0.35, stagger: 0.32 })
        .from(q('.fo-rail'), { autoAlpha: 0, duration: 0.35, stagger: 0.9 }, 0.6)
        .to(q('.fo-cell, .fo-rail'), { autoAlpha: 0, duration: 0.6 }, '+=1.8'));

      const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => loops.forEach((l) => (self.isActive ? l.resume() : l.pause())) });
      if (!st.isActive) loops.forEach((l) => l.pause());
      return () => { st.kill(); };
    });

    // Hilo: las piezas viajan de la fábrica a la obra.
    const flujo = (vertical: boolean) => () => {
      const track = root.querySelector<HTMLElement>('.fo-thread')!;
      // Solo las piezas visibles (en vertical se ocultan tres), repartidas parejo a lo largo del hilo.
      const chips = gsap.utils.toArray<HTMLElement>('.fo-chip', root).filter((el) => el.offsetParent !== null);
      const medir = () => (vertical ? track.clientHeight : track.clientWidth);
      let largo = medir();
      const ro = new ResizeObserver(() => { largo = medir(); });
      ro.observe(track);
      const tweens = chips.map((el, i) => {
        const p = (i + 0.5) / chips.length;
        const mover = gsap.quickSetter(el, vertical ? 'y' : 'x', 'px');
        const fundir = gsap.quickSetter(el, 'opacity');
        const estado = { u: 0 };
        const pintar = () => { mover((estado.u - p) * largo); fundir(clamp(Math.min(estado.u, 1 - estado.u) / FADE)); };
        const tw = gsap.to(estado, { u: 1, duration: SEGUNDOS, ease: 'none', repeat: -1, paused: true, onUpdate: pintar });
        tw.progress(p);
        pintar();
        return tw;
      });
      const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => tweens.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())) });
      if (st.isActive) tweens.forEach((tw) => tw.resume());
      return () => { st.kill(); ro.disconnect(); tweens.forEach((tw) => tw.kill()); gsap.set(chips, { clearProps: 'transform,opacity' }); };
    };
    mm.add(MQ_HORIZONTAL, flujo(false));
    mm.add(MQ_VERTICAL, flujo(true));
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div className="fo" ref={ref}>
      <figure className="fo-end fo-a">
        <Fabrica />
        <figcaption className="fo-place"><Txt>{t.from}</Txt></figcaption>
      </figure>
      <div className="fo-thread" aria-hidden="true">
        <i className="fo-line" />
        {PIEZAS.map((id, i) => (
          <span className="fo-chip" key={i} style={{ '--p': (i + 0.5) / PIEZAS.length } as CSSProperties}><PiezaIco id={id} /></span>
        ))}
      </div>
      <p className="fo-flow"><Txt>{t.flow}</Txt></p>
      <figure className="fo-end fo-b">
        <Obra />
        <figcaption className="fo-place"><Txt>{t.to}</Txt></figcaption>
      </figure>
    </div>
  );
}
