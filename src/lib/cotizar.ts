'use client';
import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/i18n/I18nProvider';
import { scrollToId } from './smooth';

/** Ir al pedido de cotización: en el catálogo baja al formulario; en otra página lleva al catálogo. */
export function useIrACotizar() {
  const router = useRouter();
  const { href } = useI18n();
  return useCallback(() => {
    if (document.getElementById('cotizar')) requestAnimationFrame(() => scrollToId('cotizar'));
    else router.push(href('catalog', 'cotizar'));
  }, [router, href]);
}
