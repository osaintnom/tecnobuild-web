// Destacados del catálogo (estilo vitrina): producto recortado sobre el estudio, con 2 o 3 atributos.
// Solo atributos que dicen las fichas de fábrica (ver docs/sitio.md). Los textos van en i18n (featured.items),
// con la misma clave que el código de familia.
// Imagen: render de fábrica sin fondo, con el vidrio translúcido (public/catalogo/destacados/<código>.webp).

export type FeaturedIcon = 'tilt' | 'proj' | 'glass' | 'seal' | 'slim' | 'blind';

export interface Featured {
  /** Código de familia (como en los catálogos de fábrica). Si la familia ya está en el catálogo, abre el recorrido en ella. */
  codigo: string;
  /** Modelo que se nombra en el pedido mientras la familia no esté en el catálogo. */
  modelo: string;
  img: string;
  /** Proporción ancho/alto de la imagen. */
  ratio: number;
  /** Alto del producto en el estudio (% del alto del bloque). */
  alto: number;
  icons: FeaturedIcon[];
}

export const FEATURED: Featured[] = [
  { codigo: 'TB-JY-LA03', modelo: 'TB-JY-LA03-01', img: '/catalogo/destacados/tb-jy-la03.webp', ratio: 403 / 900, alto: 84, icons: ['tilt', 'glass', 'seal'] },
  { codigo: 'TB-JY-LC06', modelo: 'TB-JY-LC06-01', img: '/catalogo/destacados/tb-jy-lc06.webp', ratio: 799 / 900, alto: 76, icons: ['slim', 'blind', 'seal'] },
  { codigo: 'TB-JY-LA02', modelo: 'TB-JY-LA02-01', img: '/catalogo/destacados/tb-jy-la02.webp', ratio: 417 / 900, alto: 84, icons: ['proj', 'glass', 'seal'] },
];
