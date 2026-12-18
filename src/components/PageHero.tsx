import { Txt } from './Txt';

/** Cabecera de las páginas interiores: foto real de fondo, título (1–2 líneas) y bajada (1–2 frases). Sin botones: el llamado está en el menú y en el cierre. */
export function PageHero({ title, lead, src, alt, label }: { title: React.ReactNode; lead: React.ReactNode; src: string; alt: string; label: string }) {
  return (
    <section className="sec-hero short tone-dark" data-tone="dark">
      <img className="sh-bg" src={src} alt={alt} fetchPriority="high" decoding="async" />
      <div className="sh-shade" aria-hidden="true" />
      <div className="wrap sh-in">
        <h1 className="sh-title"><Txt>{title}</Txt></h1>
        <div className="sh-line" aria-hidden="true" />
        <p className="sh-lead"><Txt>{lead}</Txt></p>
      </div>
      <p className="sh-tag">{label}</p>
    </section>
  );
}
