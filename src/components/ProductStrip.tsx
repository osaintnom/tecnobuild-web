'use client';
import { useRef } from 'react';
import { useAutoCarousel } from '@/lib/carousel';
import Link from 'next/link';
import { famById, publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';
import { familyPath } from '@/i18n/config';

/**
 * Franja de fotos de producto bajo el hero: una por ambiente del edificio.
 * Son fotos de catálogo (producto), no obras nuestras: el rótulo dice la categoría y el nombre del producto.
 * Las fotos están achicadas en public/portada/<FAMILIA>.jpg (las originales del catálogo pesan el doble).
 * `fit: 'contain'` para las fotos de producto sobre fondo blanco (la bacha), así no se recortan.
 */
const ITEMS: { codigo: string; fit?: 'contain'; pos?: string }[] = [
  { codigo: 'TB-GR-BE01', fit: 'contain' },
  { codigo: 'TB-HN-DE02' },
  { codigo: 'TB-TK-MP02', pos: '62% 50%' },
  { codigo: 'TB-TK-EC01', pos: '40% 50%' },
  { codigo: 'TB-HN-VE01' },
];

export function ProductStrip() {
  const { t: { hero: t }, href, cat: ct, locale } = useI18n();
  const items = ITEMS.filter((i) => famById[i.codigo]);
  const row = useRef<HTMLUListElement>(null);
  const loop = useAutoCarousel(row, 900, 3);
  return (
    <div className="strip">
      <div className="strip-hd">
        <p className="strip-k" id="stripK">{t.stripK}</p>
        <Link className="strip-all" href={href('catalog')}>{t.stripAll}</Link>
      </div>
      <ul className="strip-list" aria-labelledby="stripK" ref={row}>
        {(loop ? [...items, ...items] : items).map(({ codigo, fit, pos }, j) => {
          const f = famById[codigo];
          const copy = j >= items.length;
          return (
            <li key={j} data-slide aria-hidden={copy || undefined}>
              <Link className="strip-item" href={familyPath(locale, codigo)} tabIndex={copy ? -1 : undefined}>
                <span className={`strip-ph${fit === 'contain' ? ' contain' : ''}`}>
                  <img src={publicUrl(`/portada/${codigo}.jpg`)} alt="" loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
                </span>
                <span className="strip-cat">{ct.categoria(f.categoria)}</span>
                <span className="strip-nm">{ct.fam(f).nombre}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
