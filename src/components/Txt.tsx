import { esPend } from '@/content/pendiente';

/** Texto del diccionario; si todavía no está aprobado, se ve como «pendiente» (borde punteado). */
export function Txt({ children }: { children: React.ReactNode }) {
  return esPend(children) ? <span className="pend">{children}</span> : <>{children}</>;
}
