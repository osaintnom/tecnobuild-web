'use client';
import { useRef } from 'react';
import { Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Edificio } from '@/components/edificio/Edificio';
import { GAP, SHIFT } from '@/components/edificio/geometria';
import { estadoExplotado, K0 } from '@/components/edificio/estados';
import { publicUrl } from '@/content/catalog';
import { esPend } from '@/content/pendiente';
import { ScrollTrigger, useGSAP, gsap, MQ_PIN, clamp } from '@/lib/motion';
import { useI18n } from '@/i18n/I18nProvider';

/** Celular y tablet: el edificio queda fijo arriba y se construye con las etapas que pasan debajo (sticky, sin tramo fijado). */
const MQ_LISTA = '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)';

const SCROLL_VH = 3.2; // el tramo fijo entero: 320 vh (como en la rama rediseno)

/** Encuadre de la foto por etapa, cuando el centro corta lo que importa (07: la baranda de vidrio, no solo los escalones). */
const ENCUADRE: Record<number, string> = { 6: 'center 30%' };

/**
 * Qué hacemos · construcción: la misma animación del tramo «Lo que ofrecemos» de la rama rediseno (pedido del usuario).
 * Un tramo fijo con UN edificio a la derecha, en vista explotada con los rótulos PB…AZ; cada etapa lo hace avanzar:
 *   1.ª → las capas se separan del todo · 2.ª → las piezas que traemos se marcan en naranja ·
 *   3.ª → las capas bajan y encastran · última → el edificio queda terminado, con detalle (luz, vidrio con reflejo,
 *   parantes, pasamanos), sombra y ventanas encendidas.
 * A la izquierda, la etapa activa (título, texto y foto) y la barra de etapas. Solo entran las etapas con texto.
 * Celular y tablet (pedido del usuario, 22/12/2026): el edificio queda fijo arriba y hace lo mismo con el scroll; sin fotos.
 * «Reducir movimiento»: el edificio terminado arriba y las etapas en lista, con sus fotos.
 */
export function Construccion() {
  const { t: { pages: { what: t }, home: { how, buildingAria } } } = useI18n();
  const etapas = t.stages.map((e, i) => ({ ...e, i })).filter((e) => !esPend(e.body));
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = ref.current!;
    const mm = gsap.matchMedia();
    const armar = (fijo: boolean) => {
      const q = <T extends Element = SVGElement>(sel: string) => gsap.utils.toArray<T>(sel, root);
      const layers = q('.eg-lay');
      const within = (i: number, sel: string) => q(`.eg-lay[data-i="${i}"] ${sel}`);
      const paths = (i: number, sel: string) => q(`.eg-lay[data-i="${i}"] ${sel} path`);
      const items = q<HTMLElement>('.cs-st');
      const segs = q<HTMLElement>('.cs-bar i');
      const n = layers.length;
      const N = items.length;
      const at = (k: number) => (k * N) / 4; // las 4 fases del edificio repartidas en las etapas que haya
      estadoExplotado(root);
      gsap.set(q('.eg-det, .eg-hand'), { opacity: 0 });

      let cur = -1;
      const show = (time: number) => {
        const k = clamp(Math.floor(time + 0.03), 0, N - 1);
        if (k === cur) return;
        cur = k;
        items.forEach((el, j) => el.classList.toggle('on', j === k));
      };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => show(tl.time()),
        paused: !fijo,
        scrollTrigger: fijo ? { trigger: root, start: 'top top', end: () => `+=${Math.round(innerHeight * SCROLL_VH)}`, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 } : undefined,
      });
      show(0);
      // 1 · la vista explotada se abre del todo, capa por capa
      layers.forEach((l, i) => tl.fromTo(l, { y: -GAP * K0 * i }, { y: -GAP * i, duration: 0.9 * at(1), ease: 'power2.inOut' }, i * 0.015));
      // 2 · las piezas que traemos se marcan en naranja dentro de cada capa
      layers.forEach((_, i) => {
        const t0 = at(1) + (i / n) * 0.55 * at(1);
        const pc = (sel: string, d: number, off: number) => {
          const g = within(i, sel);
          if (!g.length) return;
          tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.15 }, t0 + off)
            .fromTo(paths(i, sel), { drawSVG: '0%' }, { drawSVG: '100%', duration: d, stagger: 0.03 }, t0 + off);
        };
        pc('.eg-pc-b', 0.25, 0); pc('.eg-pc-w', 0.3, 0.1); pc('.eg-pc-bl', 0.25, 0.2); pc('.eg-pc-r', 0.3, 0.1);
      });
      // 3 · las capas bajan y encastran, de abajo hacia arriba, y el dibujo sube para quedar centrado
      layers.forEach((l, i) => {
        if (i > 0) tl.fromTo(l, { y: -GAP * i }, { y: 0, duration: 0.7 * at(1), ease: 'power2.inOut', immediateRender: false }, at(2) + (i - 1) * 0.04);
      });
      tl.fromTo(q('.eg-all'), { y: 0 }, { y: SHIFT, duration: 0.9 * at(1), ease: 'power2.inOut', immediateRender: false }, at(2));
      // 4 · terminado: se apagan las piezas y los rótulos, las caras quedan con luz, vidrio, parantes, pasamanos y sombra
      tl.to(q('.eg-pc-w, .eg-pc-b, .eg-pc-bl, .eg-ln, .eg-lb, .eg-wn, .eg-bx'), { opacity: 0, duration: 0.25 }, at(3))
        .to(q('.eg-dn, .eg-core, .eg-glass, .eg-det, .eg-hand'), { opacity: 1, duration: 0.4, stagger: 0.012 }, at(3) + 0.1)
        .to(q('.eg-lit path'), { opacity: 1, duration: 0.3, stagger: { amount: 0.25, from: 'random' } }, at(3) + 0.4)
        .to(q('.eg-shadow'), { opacity: 1, duration: 0.6 }, at(3) + 0.35)
        .set({}, {}, N);
      segs.forEach((sg, k) => tl.fromTo(sg, { scaleX: 0 }, { scaleX: 1, duration: 1 }, k));

      if (!fijo) {
        gsap.set(q('.eg'), { visibility: 'visible' });
        const bld = root.querySelector<HTMLElement>('.cs-bld')!;
        // Tiempo de la animación = etapa que cruza la línea de lectura (debajo del edificio) + cuánto se avanzó en ella.
        const medir = () => {
          const linea = bld.getBoundingClientRect().bottom + 110;
          let time = 0;
          items.forEach((el, k) => {
            const r = el.getBoundingClientRect();
            if (r.top <= linea) time = k + clamp((linea - r.top) / r.height, 0, 1);
          });
          // Termina a mitad de la última etapa: el edificio listo se ve antes de que la sección se vaya.
          gsap.to(tl, { time: Math.min(N, (time * N) / (N - 0.55)), duration: 0.5, ease: 'power2.out', overwrite: true });
        };
        const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: medir, onRefresh: medir });
        return () => { st.kill(); gsap.killTweensOf(tl); tl.kill(); items.forEach((el, j) => el.classList.toggle('on', j === 0)); };
      }

      // Entrada: las capas aparecen una por una y el solado se dibuja (no lo toca el scroll)
      gsap.set(q('.eg'), { visibility: 'visible' });
      const entrada = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: root, start: 'top 70%', once: true } });
      entrada.fromTo(q('.eg'), { y: 36 }, { y: 0, duration: 0.9 }, 0)
        .fromTo(layers, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.08 }, 0)
        .fromTo(q('.eg-ln path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, stagger: 0.015 }, 0.4);

      return () => { entrada.kill(); tl.scrollTrigger?.kill(); tl.kill(); items.forEach((el, j) => el.classList.toggle('on', j === 0)); };
    };
    mm.add(MQ_PIN, () => armar(true));
    mm.add(MQ_LISTA, () => armar(false));
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section className="cs tone-dark" id="etapas" data-tone="dark" ref={ref}>
      <div className="wrap cs-in">
        <div className="cs-tx">
          <h2 className="h2 cs-title"><Txt>{t.stagesTitle}</Txt></h2>
          <ol className="cs-list">
            {etapas.map((e, k) => (
              <li className={`cs-st${k === 0 ? ' on' : ''}`} key={e.i}>
                {/* Mismos números que el recorrido de Inicio (01–07) */}
                <span className="prod-n" aria-hidden="true">{String(e.i + 1).padStart(2, '0')}</span>
                <h3 className="h3"><Txt>{how.steps[e.i]}</Txt></h3>
                <p><Txt>{e.body}</Txt></p>
                {e.photo && <Foto src={publicUrl(e.photo)} alt={e.alt} ratio="16 / 9" pos={ENCUADRE[e.i]} />}
              </li>
            ))}
          </ol>
          <div className="cs-bar" aria-hidden="true">{etapas.map((e) => <span key={e.i}><i /></span>)}</div>
        </div>
        <div className="cs-bld" role="img" aria-label={buildingAria}><Edificio detalle /></div>
      </div>
    </section>
  );
}
