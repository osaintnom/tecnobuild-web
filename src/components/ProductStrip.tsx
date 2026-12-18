'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { useAutoCarousel } from '@/lib/carousel';
import Link from 'next/link';
import { famById, publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { familyPath } from '@/i18n/config';

/**
 * Franja de fotos de producto bajo el hero: una por ambiente del edificio.
 * Son fotos de catálogo (producto), no obras nuestras: el rótulo dice la categoría y el nombre del producto.
 * Fotos: en mobile alcanza la achicada (public/portada/<FAMILIA>.jpg, 720px); en desktop la foto abierta
 * ocupa casi 1000px, así que usa la del catálogo (public/catalogo/fotos/<FAMILIA>/principal.jpg, 1200px).
 * `fit: 'contain'` para las fotos de producto sobre fondo blanco (la bacha), así no se recortan.
 *
 * Desktop (>900px): acordeón. Una foto abierta y las demás angostas con la categoría en vertical;
 * La abierta se ve entera (contain) sobre la misma foto desenfocada, sin recorte;
 * se abre la que tiene el mouse o el foco, y si nadie la toca pasa sola cada SECONDS (no con «reducir movimiento»).
 * En pantalla táctil, el primer toque abre la foto y el segundo lleva a la familia.
 * Celular y tablet (≤900px): fila que se desliza (useAutoCarousel).
 */
// `foto`: foto propia de la franja en public/portada/<foto>.jpg (720px) y <foto>-1600.jpg, en vez de la de la familia.
// Barandas: la foto de mayor resolución del PDF de barandas (la de la familia es chica y borrosa).
// Solo vidrio y aluminio (foco de TECNO.BUILD, pedido del usuario 18/12/2026): barandas, aberturas de aluminio, mamparas y aleros de vidrio.
// Nada de bachas, cocinas ni herrajes de cocina en la portada.
const ITEMS: { codigo: string; fit?: 'contain'; pos?: string; label?: 'stripRail'; foto?: string }[] = [
  { codigo: 'TB-TK-BV02', label: 'stripRail', foto: 'barandas' },
  { codigo: 'TB-JY-LC06', fit: 'contain' },
  { codigo: 'TB-TK-MP02', pos: '62% 50%' },
  { codigo: 'TB-JY-LA03', fit: 'contain' },
  { codigo: 'TB-TK-FV02', fit: 'contain' },
];
/** Familias con foto chica propia en public/portada/<codigo>.jpg; las demás usan la foto del catálogo en los dos tamaños. */
const PORTADA = new Set(['TB-TK-MP02']);
const SECONDS = 5;
const src = (codigo: string, foto?: string) => {
  const chica = foto || PORTADA.has(codigo) ? `/portada/${foto ?? codigo}.jpg` : `/catalogo/fotos/${codigo}/principal.jpg`;
  const grande = foto ? `/portada/${foto}-1600.jpg` : `/catalogo/fotos/${codigo}/principal.jpg`;
  return { src: publicUrl(chica), srcSet: `${publicUrl(chica)} 720w, ${publicUrl(grande)} ${foto ? 1600 : 1200}w`, sizes: '(min-width: 901px) 60vw, 42vw' };
};

export function ProductStrip() {
  const { t: { hero: t }, href, cat: ct, locale } = useI18n();
  const items = ITEMS.filter((i) => famById[i.codigo]);
  const row = useRef<HTMLUListElement>(null);
  const loop = useAutoCarousel(row, 900, 3);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const pointer = useRef('');

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !loop && !held && visible && !still;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), SECONDS * 1000);
    return () => clearTimeout(id);
  }, [running, active, items.length]);

  return (
    <div className="strip">
      <div className="strip-hd">
        <p className="strip-k" id="stripK">{t.stripK}</p>
        <Link className="strip-all" href={href('catalog')}>{t.stripAll}</Link>
      </div>
      <ul
        className={`strip-list${running ? ' run' : ''}`}
        aria-labelledby="stripK"
        ref={row}
        style={{ '--dur': `${SECONDS}s` } as CSSProperties}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      >
        {(loop ? [...items, ...items] : items).map(({ codigo, fit, pos, label, foto }, j) => {
          const f = famById[codigo];
          const cat = label ? t[label].cat : ct.categoria(f.categoria);
          const name = label ? t[label].name : ct.fam(f).nombre;
          const copy = j >= items.length;
          const on = !loop && j === active;
          return (
            <li key={j} data-slide aria-hidden={copy || undefined} className={on ? 'on' : undefined} onMouseEnter={() => !loop && setActive(j)}>
              <Link
                className="strip-item"
                href={familyPath(locale, codigo)}
                tabIndex={copy ? -1 : undefined}
                onFocus={() => !loop && setActive(j)}
                onPointerDown={(e) => { pointer.current = e.pointerType; }}
                onClick={(e) => {
                  if (!loop && !on && pointer.current === 'touch') { e.preventDefault(); setActive(j); }
                }}
              >
                <span className={`strip-ph${fit === 'contain' ? ' contain' : ''}`}>
                  <img className="strip-bg" {...src(codigo, foto)} alt="" loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
                  <img className="strip-full" {...src(codigo, foto)} alt="" loading="lazy" decoding="async" aria-hidden="true" />
                </span>
                <span className="strip-tx">
                  <span className="strip-cat">{cat}</span>
                  <span className="strip-nm">{name}<span className="strip-go" aria-hidden="true">→</span></span>
                </span>
                <span className="strip-v" aria-hidden="true">{cat}</span>
                <span className="strip-bar" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
