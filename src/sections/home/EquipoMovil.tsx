'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';
import './equipo.css';

const DioramaVivo = dynamic(() => import('@/components/diorama/DioramaVivo'), { ssr: false });

/**
 * China y la Argentina en celular y tablet (pedido del usuario, 22/12/2026: sin foto genérica con texto abajo ni
 * dibujo de líneas planas). Un diorama isométrico, el mundo del edificio, queda fijo arriba mientras se leen los pasos: la misma
 * ventana pasa de la fábrica a la obra y la cámara la sigue con el scroll. El selector marca dónde está el pedido y lleva a cada lugar. En desktop se ven las dos columnas de How.tsx.
 */
export function EquipoMovil() {
  const { t: { home: { how: t } } } = useI18n();
  const raiz = useRef<HTMLDivElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const [paso, setPaso] = useState(1);
  const [enArg, setEnArg] = useState(false);
  const [cerca, setCerca] = useState(false);
  const total = t.china.length;
  const lugares = [{ k: t.chinaK, lead: t.chinaLead, items: t.china, desde: 1 }, { k: t.argK, lead: t.argLead, items: t.arg, desde: total + 1 }];

  /** Línea de lectura: un poco debajo del escenario fijo. */
  const linea = useCallback(() => escena.current!.getBoundingClientRect().bottom + 90, []);

  useEffect(() => {
    const root = raiz.current!;
    const pasos = [...root.querySelectorAll<HTMLElement>('.eq-paso')];
    const arg = root.querySelectorAll('.eq-lugar')[1];
    let raf = 0;
    const medir = () => {
      raf = 0;
      if (!escena.current?.offsetParent) return;
      const y = linea();
      setEnArg(arg.getBoundingClientRect().top <= y); // el edificio ya se ve mientras se lee la bajada
      setPaso(Math.max(1, pasos.filter((p) => p.getBoundingClientRect().top <= y).length));
    };
    const pedir = () => { raf ||= requestAnimationFrame(medir); };
    medir();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    // El diorama se baja recién al acercarse; en desktop la sección está oculta y no se baja nunca.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCerca(true); io.disconnect(); } }, { rootMargin: '1500px 0px' });
    io.observe(root);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('scroll', pedir); removeEventListener('resize', pedir); };
  }, [linea]);

  const ir = (n: number) => {
    const el = raiz.current!.querySelectorAll<HTMLElement>('.eq-paso')[n - 1];
    const fijo = parseFloat(getComputedStyle(escena.current!).top) + escena.current!.offsetHeight;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - fijo - 40, behavior: quieto ? 'auto' : 'smooth' });
  };

  return (
    <div className="eq" ref={raiz}>
      <div className="eq-escena" ref={escena}>
        <div className="eq-sel" role="group" aria-labelledby="duo-title">
          {lugares.map((l, i) => (
            <button key={l.desde} type="button" aria-pressed={enArg === (i === 1)} onClick={() => ir(l.desde)}><Txt>{l.k}</Txt></button>
          ))}
        </div>
        <div className="eq-mundo">{cerca && <DioramaVivo linea={linea} />}</div>
        {/* El recorrido entero: un tramo por paso, con un corte entre China y la Argentina */}
        <div className="eq-ruta" aria-hidden="true">
          {lugares.map((l) => <span key={l.desde}>{l.items.map((_, i) => <i key={i} className={paso >= l.desde + i ? 'on' : undefined} />)}</span>)}
        </div>
      </div>
      {lugares.map((l) => (
        <div className="eq-lugar" key={l.desde}>
          <h3 className="eq-k"><Txt>{l.k}</Txt></h3>
          <p className="eq-lead"><Txt>{l.lead}</Txt></p>
          <ol>
            {l.items.map((s, i) => (
              <li className={`eq-paso${paso === l.desde + i ? ' on' : ''}`} key={i}>
                <b><Txt>{s.title}</Txt></b>
                <p><Txt>{s.body}</Txt></p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
