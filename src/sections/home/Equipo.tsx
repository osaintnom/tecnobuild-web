'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { clamp } from '@/lib/motion';
import { escenas, type Escena } from './equipoEscenas';
import './equipo.css';

/** Mismo criterio que equipo.css: celular y tablet, con alto suficiente y sin «reducir movimiento». */
const MQ_FIJA = '(max-width: 900px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)';
const url = (f: string) => publicUrl(`/equipo/${f}.jpg`);
const ESCENAS = escenas(url);

/** La foto con sus trazos. El encuadre es CSS puro: la placa cubre el cuadro y deja el foco al centro (ver .eq-placa). */
function Toma({ e }: { e: Escena }) {
  const caja = `0 0 ${e.w} ${e.h}`;
  const recorte = e.recorte && `polygon(${e.recorte.split(' ').map((p) => { const [x, y] = p.split(',').map(Number); return `${(x / e.w) * 100}% ${(y / e.h) * 100}%`; }).join(',')})`;
  const vars = { '--r': e.w / e.h, '--fx': e.foco[0] / e.w, '--fy': e.foco[1] / e.h, '--z1': e.zoom[0], '--z2': e.zoom[1], '--sw': e.h / 330 } as CSSProperties;
  return (
    <div className="eq-foto" aria-hidden="true">
      <div className="eq-placa" style={vars}>
        <img src={url(e.foto)} alt="" loading="lazy" decoding="async" />
        {e.atras && <svg viewBox={caja}>{e.atras}</svg>}
        {recorte && <img src={url(e.foto)} alt="" loading="lazy" decoding="async" style={{ clipPath: recorte }} />}
        {e.adelante && <svg viewBox={caja}>{e.adelante}</svg>}
      </div>
    </div>
  );
}

/**
 * «Un equipo en China y en la Argentina» (pedido del usuario, 22/12/2026): fotos con trazos infográficos y el texto de cada paso
 * como subtítulo sobre su imagen. Desktop: una tira por lugar, con todo a la vista. Celular y tablet: una foto a pantalla
 * completa por paso; la siguiente sube y tapa a la anterior con el scroll. Sin JS o con «reducir movimiento»: una debajo de otra.
 */
export function Equipo() {
  const { t: { home: { how: t } } } = useI18n();
  const raiz = useRef<HTMLDivElement>(null);
  const [paso, setPaso] = useState(0);
  const total = t.china.length;
  const lugares = [{ k: t.chinaK, lead: t.chinaLead, items: t.china, desde: 0 }, { k: t.argK, lead: t.argLead, items: t.arg, desde: total }];

  /** Cuánto scroll ocupa cada paso cuando la escena está fija. */
  const largo = () => {
    const r = raiz.current!;
    return (r.offsetHeight - (r.firstElementChild as HTMLElement).offsetHeight) / (ESCENAS.length - 1);
  };

  useEffect(() => {
    const r = raiz.current!;
    const pasos = [...r.querySelectorAll<HTMLElement>('.eq-paso')];
    const velos = pasos.map((el) => el.querySelector<HTMLElement>('.eq-velo')!);
    const mq = matchMedia(MQ_FIJA);
    let raf = 0;
    const pintar = () => {
      raf = 0;
      if (!mq.matches) return;
      const hdr = parseFloat(getComputedStyle(r.firstElementChild!).top) || 0;
      const p = clamp((hdr - r.getBoundingClientRect().top) / largo(), 0, pasos.length - 1);
      pasos.forEach((el, i) => {
        // Cada paso se sostiene; en la segunda mitad sube el siguiente. El que queda atrás se aleja y se oscurece.
        const entra = i === 0 ? 1 : clamp((p - (i - 1) - 0.4) / 0.6);
        const sale = clamp((p - i - 0.4) / 0.6);
        el.style.transform = `translate3d(0,${(1 - entra) * 100}%,0) scale(${1 - sale * 0.06})`;
        velos[i].style.opacity = String(sale * 0.6);
        el.style.visibility = entra > 0 && sale < 1 ? 'visible' : 'hidden';
        if (p > i - 0.35) el.classList.add('on');
      });
      setPaso(Math.round(p - 0.2));
    };
    const pedir = () => { raf ||= requestAnimationFrame(pintar); };
    const cambiar = () => {
      if (!mq.matches) pasos.forEach((el, i) => { el.style.transform = ''; el.style.visibility = ''; velos[i].style.opacity = ''; });
      pedir();
    };
    // Fuera de la escena fija, los trazos se dibujan cuando la foto entra en pantalla.
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !mq.matches) { e.target.classList.add('on'); io.unobserve(e.target); }
    }), { threshold: 0.35 });
    pasos.forEach((el) => io.observe(el));
    pintar();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    mq.addEventListener('change', cambiar);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('scroll', pedir); removeEventListener('resize', pedir); mq.removeEventListener('change', cambiar);
    };
  }, []);

  const ir = (n: number) => {
    const r = raiz.current!;
    const hdr = parseFloat(getComputedStyle(r.firstElementChild!).top) || 0;
    scrollTo({ top: r.getBoundingClientRect().top + scrollY - hdr + largo() * n + 2, behavior: 'smooth' });
  };

  return (
    <div className="eq" ref={raiz}>
      <div className="eq-fija">
        <div className="eq-sel" role="group" aria-labelledby="duo-title">
          {lugares.map((l, i) => (
            <button key={l.desde} type="button" aria-pressed={(paso >= total) === (i === 1)} onClick={() => ir(l.desde)}>
              <Txt>{l.k}</Txt>
              {/* Un tramo por paso */}
              <span aria-hidden="true">{l.items.map((_, k) => <i key={k} className={paso >= l.desde + k ? 'on' : undefined} />)}</span>
            </button>
          ))}
        </div>
        {lugares.map((l, i) => (
          <div className={`eq-lugar${(paso >= total) === (i === 1) ? ' actual' : ''}`} key={l.desde}>
            <h3 className="eq-k"><Txt>{l.k}</Txt></h3>
            <p className="eq-lead"><Txt>{l.lead}</Txt></p>
            <ol className="eq-tira" style={{ '--n': l.items.length } as CSSProperties}>
              {l.items.map((s, k) => (
                <li className="eq-paso" key={k} style={{ '--i': k } as CSSProperties}>
                  <Toma e={ESCENAS[l.desde + k]} />
                  <div className="eq-sub">
                    <b><Txt>{s.title}</Txt></b>
                    <p><Txt>{s.body}</Txt></p>
                  </div>
                  <i className="eq-velo" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
