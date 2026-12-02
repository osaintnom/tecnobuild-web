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
  'https://script.google.com/macros/s/AKfycbxejt7nDJU6xqWsaEyY71QtK8QE9xnSJRAB-7yOcyf7KNtUCMij2KdxyLyE_L-bP9Q1fA/exec';

export const CONTACT = {
  email: 'facundo@tecno.build',
  /** Para mostrar. El link sale de acá: wa.me/<solo dígitos>. */
  whatsapp: '+54 9 11 6107-1166' as string | null,
};


/** Link de WhatsApp (wa.me) a partir del número de CONTACT. */
export const whatsappUrl = (n: string) => `https://wa.me/${n.replace(/\D/g, '')}`;
