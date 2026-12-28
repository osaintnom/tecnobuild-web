'use client';
import { useRef } from 'react';
import { ScrollTrigger, useGSAP, gsap, MQ_PIN, clamp } from '@/lib/motion';
import { useI18n } from '@/i18n/I18nProvider';
import { Txt } from '@/components/Txt';
import { StageIcon, RouteRider, RIDER_POR_ETAPAS } from '@/components/StageIcon';

/** Celular y tablet: lista vertical con la línea que baja. */
const MQ_LISTA = '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)';

/**
 * Bloque 3 · «De la fábrica a tu obra» (traído del sitio publicado, pedido del usuario): sección fijada en desktop donde la
 * línea avanza etapa por etapa con ícono, lugar, título y estado. Las 7 etapas son las de Negocio (docs/textos-portada.md,
 * 3a-bis). Celular y tablet (pedido del usuario, 22/12/2026): una lista
 * vertical, sin deslizar de costado; la línea baja con el scroll y enciende cada etapa al llegar. «Reducir movimiento»:
 * todas encendidas. Sin el tramo «Llegamos a tu obra» (repetía la etapa 7).
 */
export function Recorrido() {
  const scope = useRef<HTMLDivElement>(null);
  const { t: { home: { route: t } } } = useI18n();
  const STOPS = t.stops.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') }));

  useGSAP(() => {
    const root = scope.current!;
    const origin = root.querySelector<HTMLElement>('.origin')!;
    const track = root.querySelector<HTMLElement>('.origin-track')!;
    const oStops = root.querySelector<HTMLElement>('.o-stops')!;
    const route = root.querySelector<HTMLElement>('.route')!;
    const fill = root.querySelector<HTMLElement>('.route-fill')!;
    const stops = [...root.querySelectorAll<HTMLElement>('.o-stop')];
    const rider = root.querySelector<HTMLElement>('.o-rider')!;
    // La figura viaja en la punta de la línea y cambia según las etapas encendidas.
    const ride = (x: number, y: number, visible: boolean) => {
      rider.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      rider.dataset.g = String(RIDER_POR_ETAPAS[stops.filter((s) => s.classList.contains('on')).length]);
      rider.classList.toggle('show', visible);
    };
    const park = () => { rider.classList.remove('show'); rider.style.transform = ''; };
    const mm = gsap.matchMedia();

    // Desktop: el recorrido avanza en horizontal mientras la sección queda fijada.
    mm.add(MQ_PIN, () => {
      const update = (progress: number) => {
        const vw = document.documentElement.clientWidth;
        const tx = -progress * Math.max(0, track.scrollWidth - vw);
        track.style.transform = `translate3d(${tx}px,0,0)`;
        // La línea va al 60 % de la pantalla, pero se asegura de llegar a la última parada
        // al 85 % del tramo: en pantallas anchas la última parada queda más a la derecha que ese 60 %.
        const last = stops[stops.length - 1];
        const lastDot = oStops.offsetLeft + last.offsetLeft + 40;
        const w = Math.min(track.scrollWidth, Math.max(-tx + vw * 0.6, clamp(progress / 0.85) * (lastDot + 24)));
        // La línea nace en la primera parada (no cruza el título): se descuenta lo que hay antes de ella.
        const fw = Math.max(0, w - oStops.offsetLeft - route.offsetLeft);
        fill.style.width = `${fw}px`;
        stops.forEach((s) => s.classList.toggle('on', oStops.offsetLeft + s.offsetLeft + 40 <= w));
        ride(route.offsetLeft + fw, route.offsetTop + 1, fw > 0);
      };
      const st = ScrollTrigger.create({
        trigger: origin,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => update(progress),
        onRefresh: ({ progress }) => update(progress),
      });
      return () => { st.kill(); park(); track.style.transform = ''; fill.style.width = ''; };
    });
    // Sin movimiento todas las paradas encendidas.
    mm.add('(prefers-reduced-motion: reduce)', () => { stops.forEach((s) => s.classList.add('on')); });
    // Celular y tablet: la línea baja con el scroll y enciende cada parada al llegar.
    mm.add(MQ_LISTA, () => {
      const update = (progress: number) => {
        fill.style.transform = `scaleY(${progress})`;
        const y = route.offsetTop + route.offsetHeight * progress;
        stops.forEach((s) => s.classList.toggle('on', s.offsetTop <= y));
        ride(route.offsetLeft + 1, y, progress > 0 && progress < 1);
      };
      const st = ScrollTrigger.create({
        trigger: oStops,
        start: 'top 65%',
        end: 'bottom 65%',
        onUpdate: ({ progress }) => update(progress),
        onRefresh: ({ progress }) => update(progress),
      });
      return () => { st.kill(); park(); fill.style.transform = ''; };
    });

  }, { scope });

  return (
    <div ref={scope}>
      <section className="pin origin tone-dark" id="como" data-tone="dark" style={{ '--pin-h': '300vh' } as React.CSSProperties}>
        <div className="pin-stick">
          <div className="origin-track">
            <div className="o-intro">
              <h2 className="h2"><Txt>{t.title}</Txt></h2>
              <p className="lead"><Txt>{t.lead}</Txt></p>
              <p className="o-sign"><b><Txt>{t.signK}</Txt></b><Txt>{t.sign}</Txt></p>
            </div>
            <div className="o-stops">
              <div className="route" aria-hidden="true"><div className="route-fill" /></div>
              {STOPS.map((s, i) => (
                <article className="o-stop" key={s.n}>
                  <span className="o-dot" aria-hidden="true" />
                  <StageIcon i={i} />
                  <p className="coord"><b>{s.n}</b> &nbsp;<Txt>{s.place}</Txt>{s.coord && <> &nbsp;·&nbsp; {s.coord}</>}</p>
                  <h3 className="h3"><Txt>{s.title}</Txt></h3>
                  <p><Txt>{s.body}</Txt></p>
                  <p className="o-state"><i aria-hidden="true" /><span><Txt>{t.notice}</Txt> · <b><Txt>{s.estado}</Txt></b></span></p>
                </article>
              ))}
              <RouteRider />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
