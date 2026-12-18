/**
 * Marcador visible de «texto pendiente»: lo que todavía no aprobó TECNO.BUILD (o falta en inglés) no se inventa.
 * Se muestra con borde punteado (ver `Txt`) hasta que Negocio lo defina en docs/textos-portada.md.
 */
export const PEND = '[PENDIENTE';
export const pend = (que: string) => `${PEND}: ${que}]`;
export const esPend = (v: unknown): v is string => typeof v === 'string' && v.startsWith(PEND);
