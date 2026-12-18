'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { Txt } from '@/components/Txt';
import { useI18n } from '@/i18n/I18nProvider';
import { lockScroll } from '@/lib/smooth';
import type { PageId } from '@/i18n/config';

/** Páginas del menú mobile, en orden (con Inicio, que en el encabezado es el logo). */
const PAGINAS = ['home', 'about', 'what', 'projects', 'catalog'] as const;

interface Props {
  open: boolean;
  onClose: () => void;
  page: PageId;
  /** Destino de «Agendá una reunión»: el cierre de esta página o el de la portada. */
  ctaHref: string;
  lang: ReactNode;
}

/**
 * Menú mobile: hoja desde abajo sobre <dialog> nativo (foco atrapado, Esc y toque afuera cierran, la página no scrollea por detrás).
 * Desde abajo y no de costado: a media pantalla de ancho no entran accesos grandes, y abajo quedan al alcance del pulgar.
 * Es el mismo lenguaje de las otras hojas del sitio en mobile (resumen y recorrido).
 */
export function MenuSheet({ open, onClose, page, ctaHref, lang }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t: { chrome: t, home }, href } = useI18n();
  // Ancla a la que ir cuando la hoja termine de cerrarse (con la hoja abierta la página no scrollea).
  const ancla = useRef<string | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    // El foco va a la hoja y no a su primer botón: si no, Safari le dibuja el anillo de foco a la × apenas abre. Con Tab se entra igual.
    if (open && !d.open) { d.showModal(); d.focus(); lockScroll(true); }
    else if (!open && d.open) d.close();
  }, [open]);

  // Si se agranda la ventana hasta desktop con el menú abierto, se cierra (la hamburguesa ya no está).
  useEffect(() => {
    const mq = matchMedia('(min-width: 901px)');
    const cerrar = () => { if (mq.matches) ref.current?.close(); };
    mq.addEventListener('change', cerrar);
    return () => mq.removeEventListener('change', cerrar);
  }, []);

  const alCerrar = () => {
    if (ref.current?.open) return;
    lockScroll(false);
    onClose();
    const id = ancla.current;
    ancla.current = null;
    if (id) requestAnimationFrame(() => { location.hash = id; });
  };

  // Un enlace a un ancla de esta misma página (#reunion) se sigue después de cerrar; uno a otra página navega y la hoja se cierra.
  const alTocar = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a) return;
    const h = a.getAttribute('href') ?? '';
    if (h.startsWith('#')) { e.preventDefault(); ancla.current = h.slice(1); }
    ref.current?.close();
  };

  return (
    <dialog ref={ref} className="menu-sheet tone-dark" id="menu-sheet" aria-label={t.menuAria} tabIndex={-1}
      onClose={alCerrar} onClick={(e) => { if (e.target === ref.current) ref.current.close(); else alTocar(e); }}>
      <div className="ms-hd">
        <p>{t.menuAria}</p>
        <button className="x" type="button" aria-label={t.closeMenu} onClick={() => ref.current?.close()}>×</button>
      </div>
      <nav className="ms-nav" aria-label={t.navAria}>
        {PAGINAS.map((id) => (
          <Link key={id} href={href(id)} aria-current={page === id ? 'page' : undefined}>{id === 'home' ? t.home : t.nav[id]}</Link>
        ))}
      </nav>
      <div className="ms-ft">
        <a className="btn btn-primary" href={ctaHref}><Txt>{home.meeting.send}</Txt></a>
        {lang}
      </div>
    </dialog>
  );
}
