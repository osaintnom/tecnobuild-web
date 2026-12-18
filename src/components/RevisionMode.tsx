'use client';
import { useEffect } from 'react';

/**
 * Modo de revisión: con `?revision=1` en la URL se ven las marcas de «propuesta» (subrayado) y de «pendiente» (etiqueta) sobre los textos.
 * Queda guardado en el navegador hasta que se abre una página con `?revision=0`. Apagado por defecto: el sitio se ve limpio.
 */
export function RevisionMode() {
  useEffect(() => {
    const p = new URLSearchParams(location.search).get('revision');
    if (p === '1') localStorage.setItem('tb-revision', '1');
    if (p === '0') localStorage.removeItem('tb-revision');
    document.documentElement.toggleAttribute('data-revision', localStorage.getItem('tb-revision') === '1');
  }, []);
  return null;
}
