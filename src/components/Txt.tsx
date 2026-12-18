import { esPend, esProp, PROP } from '@/content/pendiente';

/** Texto del diccionario: «pendiente» (falta) o «propuesta» (sin aprobar) se ven marcados; el aprobado va plano. */
export function Txt({ children }: { children: React.ReactNode }) {
  if (esPend(children)) return <span className="pend">{children}</span>;
  if (esProp(children)) return <span className="pend prop" title="Propuesta de Negocio, sin aprobar">{children.slice(PROP.length)}</span>;
  return <>{children}</>;
}

/** Propuesta con enlaces u otros elementos dentro (lo que `prop('…')` no alcanza a marcar). */
export function Prop({ children }: { children: React.ReactNode }) {
  return <span className="pend prop" title="Propuesta de Negocio, sin aprobar">{children}</span>;
}
