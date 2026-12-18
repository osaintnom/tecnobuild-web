'use client';
import { useEffect, useRef, useState } from 'react';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { Edificio } from '@/components/edificio/Edificio';
import { publicUrl } from '@/content/catalog';
import { MQ_ANIM } from '@/lib/motion';
import { useI18n } from '@/i18n/I18nProvider';

const FOTO: Record<string, { src: string; pos: string }> = {
  barandas: { src: '/fotos/baranda-balcon.jpg', pos: 'center 40%' },
  ventanas: { src: '/fotos/ventana-fachada.jpg', pos: 'center 35%' },
  mamparas: { src: '/fotos/mampara.jpg', pos: 'center' },
};
const ORDEN = ['barandas', 'ventanas', 'mamparas'] as const;

/**
 * 2 · ¿Qué traen? El edificio acompaña a barandas, ventanas y mamparas: va resaltando una por vez (cada 2,6 s, solo mientras
 * se ve y con movimiento), y el mouse elige. Sin movimiento queda con las tres a media intensidad. Sin rótulos en el dibujo.
 * Debajo, lo demás que traemos (lista abierta).
 */
export function Products() {
  const { t: { home: { products: t, illustrative, buildingAria } } } = useI18n();
  const [active, setActive] = useState<string>('todos');
  const ref = useRef<HTMLDivElement>(null);
  const hover = useRef(false);

  useEffect(() => {
    if (!matchMedia(MQ_ANIM).matches) return;
    let i = 0, timer = 0, visible = false;
    const tick = () => { if (visible && !hover.current) setActive(ORDEN[i++ % ORDEN.length]); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !timer) { tick(); timer = window.setInterval(tick, 2600); }
      if (!visible && timer) { clearInterval(timer); timer = 0; }
    }, { threshold: 0.25 });
    io.observe(ref.current!);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);

  return (
    <Section id="traemos" title={t.title} lead={t.lead}>
      <div className="pe" data-active={active} ref={ref}>
        <div className="pe-bld" role="img" aria-label={buildingAria}><Edificio /></div>
        <ul className="pe-list">
          {t.items.map((p, i) => (
            <li className="pe-item" data-id={p.id} key={p.id}
              onMouseEnter={() => { hover.current = true; setActive(p.id); }} onMouseLeave={() => { hover.current = false; }}>
              <Foto src={publicUrl(FOTO[p.id].src)} alt={p.alt} pos={FOTO[p.id].pos} label={illustrative} ratio="1 / 1" />
              <div className="pe-head">
                <span className="prod-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3"><Txt>{p.name}</Txt></h3>
                <p className="prod-desc"><Txt>{p.desc}</Txt></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="also">
        <p className="also-k"><Txt>{t.alsoK}</Txt></p>
        <ul className="also-tiles">
          {t.also.map((a) => (
            <li key={a.name}>
              <img src={publicUrl(a.photo)} alt={a.alt} loading="lazy" decoding="async" style={{ objectPosition: a.pos, transformOrigin: a.pos, transform: `scale(${a.zoom})` }} />
              <span>{a.name}</span>
            </li>
          ))}
        </ul>
        <p className="also-more"><Txt>{t.alsoMore}</Txt> <span className="also-tag">{illustrative}</span></p>
      </div>
    </Section>
  );
}
