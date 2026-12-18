/**
 * Marcador visible de «texto pendiente»: lo que todavía no aprobó TECNO.BUILD (o falta en inglés) no se inventa.
 * Se muestra con borde punteado (ver `Txt`) hasta que Negocio lo defina en docs/textos-portada.md.
 */
export const PEND = '[PENDIENTE';
export const pend = (que: string) => `${PEND}: ${que}]`;
export const esPend = (v: unknown): v is string => typeof v === 'string' && v.startsWith(PEND);

/**
 * Texto redactado por Negocio que el usuario todavía no aprobó: se ve como «propuesta» (borde punteado, etiqueta).
 * Cuando Negocio avise que está aprobado, se saca prop() y queda el texto plano.
 */
export const PROP = '[PROPUESTA] ';
export const prop = (texto: string) => `${PROP}${texto}`;
export const esProp = (v: unknown): v is string => typeof v === 'string' && v.startsWith(PROP);
