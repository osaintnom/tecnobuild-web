import { Txt } from './Txt';

interface Props {
  id: string;
  tone?: 'light' | 'alt' | 'dark';
  title: React.ReactNode;
  /** Bajada. Con `split`, va a la derecha del título (misma fila de la grilla); sin él, debajo, a todo el ancho. */
  lead?: React.ReactNode;
  split?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Sección de la portada sobre la grilla del sitio: título a todo el ancho de la grilla, bajada alineada a ella
 * y un cuerpo de una o dos columnas (`.cols-1`, `.cols-2`). Una sección sin contenido no se monta.
 */
export function Section({ id, tone = 'light', title, lead, split, className = '', children }: Props) {
  const dark = tone === 'dark';
  return (
    <section className={`sec sec-${tone}${dark ? ' tone-dark' : ''} ${className}`} id={id} data-tone={dark ? 'dark' : 'light'}>
      <div className="wrap">
        <header className={`sec-head${split ? ' split' : ''}`}>
          <h2 className="h2 rv"><Txt>{title}</Txt></h2>
          {lead && <p className="sec-lead"><Txt>{lead}</Txt></p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Foto con rótulo opcional. Sin aclaración «imagen ilustrativa» (pedido del usuario, 18/12/2026): por eso ninguna foto ilustrativa va junto a un cliente o en Proyectos. */
export function Foto({ src, alt, label, ratio = '3 / 2', pos = 'center', loading = 'lazy', className = '' }: {
  src: string; alt: string; label?: string; ratio?: string; pos?: string; loading?: 'lazy' | 'eager'; className?: string;
}) {
  return (
    <figure className={`foto ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading={loading} decoding="async" style={{ objectPosition: pos }} />
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}
