import { Txt } from './Txt';

/** Cabecera sobria de las páginas de detalle: título y, si hay, una bajada corta. Sin foto detrás (la portada es la única con foto). */
export function PageHero({ title, lead }: { title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <section className="page-hero" data-tone="light">
      <div className="wrap">
        <h1 className="page-title"><Txt>{title}</Txt></h1>
        <div className="sh-line" aria-hidden="true" />
        {lead && <p className="page-lead"><Txt>{lead}</Txt></p>}
      </div>
    </section>
  );
}
