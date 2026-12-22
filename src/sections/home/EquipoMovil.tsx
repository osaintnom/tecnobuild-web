'use client';
import { useEffect, useRef, useState } from 'react';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';
import './equipo.css';

/** Edificio de las escenas de la Argentina: 3 × 3 vanos; el del medio espera la ventana. */
const VANOS = [0, 1, 2].flatMap((f) => [0, 1, 2].map((c) => ({ x: 206 + c * 42, y: 62 + f * 48, espera: f === 1 && c === 1 })));

/** La ventana y lo que la rodea. Cada escena es un estado de CSS según `data-paso` (equipo.css); sin medidas ni datos inventados. */
function Dibujo({ paso }: { paso: number }) {
  return (
    <svg className="eq-dib" viewBox="0 0 360 250" data-paso={paso} aria-hidden="true" focusable="false">
      <g className="eq-fabrica">
        <path d="M44 214V96l54-34v34l54-34v34l54-34v34l54-34v34h56v118z" />
        <path d="M28 214h304M284 96V40h18v56" />
      </g>
      <g className="eq-plano">
        <path d="M70 20h220v210H70zM70 206h220M226 206v24" />
      </g>
      <g className="eq-barco">
        <path d="M58 176h244l-26 44H88z" />
        <path d="M74 176v-26h26v26M260 176v-58h28v58" />
        <path className="eq-ola" d="M10 232q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0" />
      </g>
      <g className="eq-edificio">
        <path d="M194 214V46h140v168M182 214h164M194 94h140M194 142h140M194 190h140" />
        {VANOS.map((v) => <rect key={`${v.x}-${v.y}`} className={v.espera ? 'eq-espera' : 'eq-vano'} x={v.x} y={v.y} width="32" height="26" />)}
      </g>
      <g className="eq-camion">
        <path d="M14 190h112v-10M126 190v-54h24l18 26v28h-42M136 146h11l10 16h-21z" />
        <circle cx="42" cy="200" r="12" /><circle cx="146" cy="200" r="12" />
      </g>
      <g className="eq-ventana">
        <rect className="eq-vidrio" x="-68" y="-56" width="136" height="112" />
        <path className="eq-reflejo" d="M-52 20L-24-36M-38 32L-4-36M20 34L50-26" />
        <path className="eq-marco" d="M-76-64H76V64H-76z" />
        <path className="eq-hoja" d="M-68-56H4V56H-68zM-4-56H68V56H-4zM-76-64l8 8M76-64l-8 8M-76 64l8-8M76 64l-8-8" />
        <path className="eq-manija" d="M-10-10v20" />
      </g>
      <g className="eq-lupa"><circle cx="150" cy="130" r="62" /><path d="M195 174l44 44" /></g>
      <path className="eq-barrido" d="M84 48v154" />
      <g className="eq-cotas"><path d="M94 44h172M94 36v16M266 36v16M290 66v128M282 66h16M282 194h16" /></g>
      <g className="eq-cajon"><path d="M112 74h136v102H112zM112 74l136 102M248 74L112 176" /></g>
      <g className="eq-ok"><circle cx="262" cy="190" r="20" /><path d="M253 190l7 7 12-14" /></g>
      <g className="eq-repuesto"><path d="M70 150h44v52H70zM80 188l22-28" /><path className="eq-mas" d="M92 116v18M83 125h18" /></g>
    </svg>
  );
}

/**
 * China y la Argentina en celular y tablet (pedido del usuario, 22/12/2026: sin foto genérica con texto abajo). Un dibujo propio
 * queda fijo arriba mientras se leen los pasos: la misma ventana pasa de la fábrica al edificio. El selector marca dónde está el
 * pedido y lleva a cada lugar. En desktop se ven las dos columnas de How.tsx.
 */
export function EquipoMovil() {
  const { t: { home: { how: t } } } = useI18n();
  const raiz = useRef<HTMLDivElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const [paso, setPaso] = useState(1);
  const total = t.china.length;
  const lugares = [{ k: t.chinaK, lead: t.chinaLead, items: t.china, desde: 1 }, { k: t.argK, lead: t.argLead, items: t.arg, desde: total + 1 }];

  useEffect(() => {
    const pasos = [...raiz.current!.querySelectorAll<HTMLElement>('.eq-paso')];
    let raf = 0;
    const medir = () => {
      raf = 0;
      if (!escena.current?.offsetParent) return;
      // Línea de lectura: un poco debajo del dibujo fijo.
      const linea = escena.current.getBoundingClientRect().bottom + 90;
      setPaso(Math.max(1, pasos.filter((p) => p.getBoundingClientRect().top <= linea).length));
    };
    const pedir = () => { raf ||= requestAnimationFrame(medir); };
    medir();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', pedir); removeEventListener('resize', pedir); };
  }, []);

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
            <button key={l.desde} type="button" aria-pressed={(paso > total) === (i === 1)} onClick={() => ir(l.desde)}><Txt>{l.k}</Txt></button>
          ))}
        </div>
        <Dibujo paso={paso} />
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
