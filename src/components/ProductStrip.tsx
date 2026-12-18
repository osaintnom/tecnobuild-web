'use client';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { Txt } from '@/components/Txt';
import { useAutoCarousel } from '@/lib/carousel';
import Link from 'next/link';
import { famById, publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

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
// Solo vidrio y aluminio (foco de TECNO.BUILD, pedido del usuario 18/12/2026): barandas, ventanas y cerramientos, mamparas de baño.
// Pedido del usuario: todas con el mismo estilo, fotos ilustrativas a sangre (public/fotos/car-*.jpg), no renders de catálogo.
// Ninguna de estas fotos se usa en otro lugar del sitio. El nombre y la categoría salen del catálogo.
// Cada foto lleva al catálogo filtrado por su categoría (?cat=), no a una pieza suelta (pedido del usuario, 18/12/2026).
// `fam`: a qué familia de «Lo que traemos» pertenece (su línea corta va debajo del nombre, si se pasa `descs`).
const ITEMS: { codigo: string; fam: string; img: string; pos?: string; label?: 'stripRail' }[] = [
  { codigo: 'TB-TK-BV02', fam: 'barandas', img: '/fotos/car-barandas.jpg', pos: 'center 40%', label: 'stripRail' },
  { codigo: 'TB-JY-LC06', fam: 'ventanas', img: '/fotos/car-corredizas.jpg', pos: 'center 30%' },
  { codigo: 'TB-JY-LA03', fam: 'ventanas', img: '/fotos/car-abrir.jpg', pos: 'center 30%' },
  { codigo: 'TB-TK-MP02', fam: 'mamparas', img: '/fotos/car-mamparas.jpg', pos: 'center' },
];
const SECONDS = 5;

/** `bare`: sin la cabecera «Del catálogo» (el bloque ya tiene título y cierra con el link al catálogo). */
export function ProductStrip({ bare = false, descs }: { bare?: boolean; descs?: Record<string, ReactNode> }) {
  const { t: { hero: t }, href, cat: ct } = useI18n();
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
      <div className="strip-hd" hidden={bare}>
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
        {(loop ? [...items, ...items] : items).map(({ codigo, fam, img, pos, label }, j) => {
          const f = famById[codigo];
          const cat = label ? t[label].cat : ct.categoria(f.categoria);
          const name = label ? t[label].name : ct.fam(f).nombre;
          const copy = j >= items.length;
          const on = !loop && j === active;
          return (
            <li key={j} data-slide aria-hidden={copy || undefined} className={on ? 'on' : undefined} onMouseEnter={() => !loop && setActive(j)}>
              <Link
                className="strip-item"
                href={`${href('catalog')}?cat=${encodeURIComponent(f.categoria)}#cat-results`}
                tabIndex={copy ? -1 : undefined}
                onFocus={() => !loop && setActive(j)}
                onPointerDown={(e) => { pointer.current = e.pointerType; }}
                onClick={(e) => {
                  if (!loop && !on && pointer.current === 'touch') { e.preventDefault(); setActive(j); }
                }}
              >
                <span className="strip-ph">
                  <img className="strip-bg" src={publicUrl(img)} alt="" loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
                </span>
                <span className="strip-tx">
                  <span className="strip-cat">{cat}</span>
                  <span className="strip-nm">{name}<span className="strip-go" aria-hidden="true">→</span></span>
                  {descs?.[fam] && <span className="strip-desc"><Txt>{descs[fam]}</Txt></span>}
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
