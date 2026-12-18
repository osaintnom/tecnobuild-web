'use client';
import { Section, Foto } from '@/components/Section';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { useI18n } from '@/i18n/I18nProvider';

const FOTO: Record<string, { src: string; pos: string }> = {
  barandas: { src: '/fotos/baranda-balcon.jpg', pos: 'center 40%' },
  ventanas: { src: '/fotos/ventana-fachada.jpg', pos: 'center 35%' },
  mamparas: { src: '/fotos/mampara.jpg', pos: 'center' },
};

/** 2 · ¿Qué traen? Barandas, ventanas y mamparas, cada una con su foto y sus variantes; debajo, lo demás que traemos. */
export function Products() {
  const { t: { home: { products: t, illustrative } } } = useI18n();
  return (
    <Section id="traemos" title={t.title} lead={t.lead}>
      <ul className="prod-list">
        {t.items.map((p, i) => (
          <li className="prod" key={p.id}>
            <Foto src={publicUrl(FOTO[p.id].src)} alt={p.alt} pos={FOTO[p.id].pos} label={illustrative} ratio="4 / 3" />
            <div className="prod-body">
              <div className="prod-head">
                <span className="prod-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3"><Txt>{p.name}</Txt></h3>
              </div>
              <p className="prod-desc"><Txt>{p.desc}</Txt></p>
            </div>
          </li>
        ))}
      </ul>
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
