// Datos de contacto y oficinas.
/** Dominio final del sitio: canonical, hreflang, sitemap y datos estructurados apuntan acá. */
export const SITE_URL = 'https://tecno.build';

export const EUROTECHNOLOGIE_URL = 'https://www.eurotechnologie.co/';

/**
 * Dirección del script de Google Apps Script que recibe los formularios (contacto y cotización):
 * guarda cada consulta en una planilla de Google y manda un aviso por mail. Ver docs/formularios/.
 * Mientras sea null, los formularios no envían nada y muestran el aviso de versión de prueba.
 */
export const FORMS_ENDPOINT: string | null =
  'https://script.google.com/macros/s/AKfycbxFK_eiHDtDOQqCKPYg-ZfR-ZFHQRS_3ZdLd0PMkq4wmsUpjoacUoknia-D-dLC8vmcoQ/exec';

/** ID de medición de Google Analytics 4 (G-XXXXXXXXXX). Mientras sea null, el sitio no carga Analytics. */
export const GA_ID: string | null = 'G-BGG28GBZWZ';

/**
 * Lugares del mapa (Mapa.tsx). Oficinas: Hong Kong y Buenos Aires; Shenzhen es zona de fábricas y no es oficina.
 * `leg`: puntas del hilo naranja (de Shenzhen a Buenos Aires). `label`/`compact`: de qué lado va el rótulo en pantalla ancha y en mobile.
 */
export const PLACES = [
  { city: 'Hong Kong', office: true, lat: 22.32, lon: 114.17, leg: null, label: 'up-right', compact: 'up-right' },
  { city: 'Shenzhen', office: false, lat: 22.54, lon: 114.06, leg: 'from', label: 'down-right', compact: 'down2-right' },
  { city: 'Buenos Aires', office: true, lat: -34.6, lon: -58.38, leg: 'to', label: 'down-left', compact: 'down-left' },
] as const;

export const CONTACT = {
  email: 'facundo@tecno.build',
  /** Para mostrar. El link sale de acá: wa.me/<solo dígitos>. */
  whatsapp: '+54 9 11 6107-1166' as string | null,
};


/** Link de WhatsApp (wa.me) a partir del número de CONTACT. */
export const whatsappUrl = (n: string, text?: string) =>
  `https://wa.me/${n.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
