// Textos del sitio en español (rioplatense, con vos). Fuente de verdad del copy: ver CLAUDE.md.
// en.tsx tiene que tener exactamente las mismas claves (lo controla el tipo Dict).
import { EtgLink } from '@/components/EtgLink';
import type { PasoId, RecId } from '@/content/pasos';

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const es = {
  meta: {
    homeTitle: 'Importación de terminaciones de obra en Argentina · TECNO.BUILD',
    homeDesc: 'Importamos directo de fábrica terminaciones para desarrolladoras y constructoras: pisos y revestimientos, puertas, cocinas y baños. Instalación opcional en el AMBA.',
    catalogTitle: 'Catálogo: bachas, grifería, herrajes, mamparas y barandas · TECNO.BUILD',
    catalogDesc: 'Bachas, grifería, herrajes de cocina y vestidor, mamparas y barandas importados directo de fábrica. Configurá cada modelo y pedí tu cotización.',
    quoteTitle: 'Pedí tu cotización de terminaciones de obra · TECNO.BUILD',
    quoteDesc: 'Pedí una cotización de terminaciones importadas directo de fábrica para tu obra en el AMBA, con los modelos que elegiste en el catálogo o sin ellos. Instalación opcional.',
    ogLocale: 'es_AR',
  },

  common: {
    buildYourProject: 'Armá tu cotización',
    contactUs: 'Contactanos',
    priceOnRequest: 'Precio a cotizar',
    yourSelection: 'Tu selección',
    requestQuote: 'Pedí tu cotización',
    keepBrowsing: 'Seguir eligiendo',
    optional: '(opcional)',
    models: (n: number) => pl(n, 'modelo', 'modelos'),
    families: (n: number) => pl(n, 'familia', 'familias'),
    colors: (n: number) => pl(n, 'color', 'colores'),
    levels: (n: number | string) => `${n} niveles`,
    and: 'y',
  },

  chrome: {
    homeAria: 'TECNO.BUILD, inicio',
    navAria: 'Principal',
    about: 'Quiénes somos',
    catalog: 'Catálogo',
    selectionAria: (n: number) => `Tu selección: ${pl(n, 'modelo', 'modelos')}`,
    seeCatalog: 'Ver catálogo',
    quote: 'Cotizar',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menuAria: 'Menú',
    chaptersAria: 'Capítulos',
    langGroup: 'Idioma',
    langAria: 'Read in English',
    chapters: {
      quienes: 'Quiénes somos', origen: 'Recorrido', responsable: 'Responsable',
      edificio: 'Edificio', empresas: 'Empresas', dudas: 'Dudas', contacto: 'Contacto',
    },
  },

  hero: {
    title: ['Construimos', 'con el mundo.'],
    lead: 'Las traemos directo de fábrica, con un solo responsable desde la compra hasta tu obra.',
    kicker: 'Importación de terminaciones de obra:',
    cats: ['Pisos y revestimientos', 'Puertas', 'Cocinas', 'Baños'],
    more: '+ Más',
    stripK: 'Del catálogo',
    stripAll: 'Ver el catálogo completo',
    // Rótulo propio para la franja cuando el nombre del catálogo es una pieza (p. ej. «Spigots para vidrio»)
    stripRail: { cat: 'Barandas', name: 'Barandas de vidrio' },
  },

  offices: [
    { city: 'Hong Kong', role: 'Búsqueda de fábricas' },
    { city: 'Shenzhen', role: 'Zona de fábricas' },
    { city: 'Miami', role: 'Administración' },
    { city: 'Buenos Aires', role: 'Venta e instalación · AMBA' },
  ],

  about: {
    eyebrow: 'Quiénes somos',
    title: 'Importamos las terminaciones de tu obra.',
    lead: (
      <>
        TECNO.BUILD es parte de <EtgLink />, un grupo que importa productos de computación desde 2001.
        Trabajamos con desarrolladoras y constructoras.
      </>
    ),
    pillars: [
      { k: 'Origen', title: 'Elegimos las fábricas', body: 'Las buscamos desde Hong Kong, las visitamos en Shenzhen y probamos muestras antes de comprar en volumen.' },
      { k: 'Importación', title: 'Traemos el material', body: 'Compramos en origen y viaja directo de la fábrica a la Argentina. Los trámites corren por nuestra cuenta.' },
      { k: 'Obra', title: 'Lo llevamos a tu obra', body: 'Entregamos en tu obra. Si querés, también lo instalamos: trabajamos con especialistas en el AMBA.' },
    ],
    placesAria: 'Dónde estamos',
  },

  origin: {
    eyebrow: 'Origen',
    title: 'De la fábrica a tu obra.',
    lead: 'Cada pedido hace este recorrido. Lo seguimos etapa por etapa y te avisamos en cada una.',
    signK: 'Seguimiento',
    sign: 'Un solo contacto para todo el recorrido: sabés siempre dónde está tu material.',
    notice: 'Aviso al cliente',
    stops: [
      { place: 'Hong Kong', title: 'Búsqueda de fábricas', body: 'Buscamos y evaluamos fábricas para cada terminación. Probamos muestras antes de comprar en volumen.', estado: 'Muestras aprobadas' },
      { place: 'Shenzhen, China', title: 'Producción', body: 'Muchas de las fábricas con las que trabajamos están en Shenzhen. Las visitamos y coordinamos con cada una la producción de tu pedido.', estado: 'En producción' },
      { place: 'Puerto de origen', coord: 'China', title: 'Embarque', body: 'Coordinamos la carga y el embarque. El material viaja directo de la fábrica a la Argentina.', estado: 'Embarcado' },
      { place: 'En tránsito', coord: 'Océano', title: 'Seguimiento', body: 'Seguimos el envío durante todo el viaje. Tenés un solo contacto que te dice en qué etapa está tu material.', estado: 'En tránsito' },
      { place: 'Buenos Aires', title: 'Importación y despacho', body: 'Nos ocupamos de la importación y de los trámites de aduana. Vos no hacés trámites.', estado: 'Despachado' },
    ],
    arriveTop: 'Hong Kong → Shenzhen → Buenos Aires · directo de fábrica',
    arrivePlace: 'Tu obra\u00a0 · \u00a0AMBA',
    arriveTitle: 'Llegamos a tu obra.',
    arriveSub: 'Entregamos según el plan acordado. La instalación es opcional: si la sumás, nos hacemos cargo.',
  },

  responsible: {
    eyebrow: 'Un solo responsable',
    title: 'Todas las terminaciones. Un solo responsable.',
    manyTitle: 'Con varios proveedores',
    many: ['Una cotización por rubro', 'Un plazo por rubro', 'Un equipo por rubro', 'Nadie responde por el conjunto'],
    oneTitle: 'Con TECNO.BUILD',
    one: ['1 cotización', '1 plan de entrega', 'Instalación opcional', 'Un responsable de punta a punta'],
    price: 'Y como compramos en origen, la relación entre precio y calidad juega a favor de tu obra.',
    lines: ['Pisos', 'Puertas', 'Cocinas', 'Baños', '+ Más'],
    supplier: (n: number) => `Proveedor ${n}`,
    figAria: 'Una línea por categoría, cada una hacia un proveedor distinto, que se unen en una sola línea naranja: TECNO.BUILD.',
  },

  showcase: {
    eyebrow: 'Catálogo',
    title: 'Tu edificio, piso por piso.',
    lead: 'En el catálogo elegís cada terminación sobre el corte del edificio, la configurás y la sumás a tu cotización.',
    cta: 'Armá tu cotización',
  },

  clients: {
    eyebrow: 'Empresas que confiaron en nosotros',
    title: 'Ya construyen con nosotros.',
    tagsAria: 'Qué les trajimos',
  },

  faq: {
    eyebrow: 'Tus dudas',
    items: [
      {
        q: 'No los conozco.',
        a: (
          <>
            Es razonable: somos nuevos como marca, TECNO.BUILD arrancó a mediados de 2026. Pero <b>desde 2001 importamos
            con <EtgLink />, trayendo productos de computación</b>. Ahora usamos esa experiencia en la obra, con un objetivo:
            simplificar la búsqueda de proveedores y la importación para bajar el costo de construir.
            Elegimos las fábricas, probamos las muestras y te traemos <b>terminaciones de excelente calidad al mejor precio</b>,
            directo de origen a tu obra.
          </>
        ),
      },
      {
        q: '¿Y si se atrasa?',
        a: <>Seguimos cada pedido de la fábrica a la obra: producción, embarque, tránsito y despacho. <b>Tenés un solo contacto</b> que te avisa en qué etapa está tu material.</>,
      },
      {
        q: '¿Y si algo falla?',
        a: <><b>Nos llamás a nosotros.</b> Respondemos por lo que te traemos y, si también lo instalamos, por la instalación. No hay un proveedor del producto y otro de la instalación pasándose la responsabilidad.</>,
      },
    ],
  },

  forms: {
    errName: 'Escribí tu nombre.',
    errPhone: 'Dejanos un teléfono o WhatsApp para contactarte.',
    errLocation: 'Indicá dónde está la obra.',
    name: 'Nombre',
    phone: 'Teléfono o WhatsApp',
    company: 'Empresa',
    send: 'Enviar consulta',
    floors: 'Pisos de la obra',
    floorsPh: 'Ej.: PB + 8 pisos',
    link: 'Link para ver el proyecto',
    linkPh: 'Web, renders, planos en Drive o Instagram',
    sending: 'Enviando…',
    errSend: (m: string) => `No pudimos enviar tu consulta. Probá de nuevo o escribinos a ${m}.`,
    protoNote: 'Versión de prueba: el formulario todavía no envía datos.',
    sentK: 'Consulta enviada',
    sentTitle: 'Recibimos tu consulta. Te contactamos para responder tus dudas y armar tu cotización.',
    sendAnother: 'Enviar otra consulta',
    preferWrite: '¿Preferís escribirnos?',
    copyMail: 'Copiar mail',
    mailCopied: 'Mail copiado.',
    copyMailFallback: (m: string) => `Copiá el mail: ${m}`,
    whatsapp: 'WhatsApp:',
    whatsappPending: 'número a confirmar',
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Contanos tu obra.',
    lead: 'Dejanos tus datos y te contactamos para responder tus dudas y armar tu cotización.',
    toCatalog: 'Armá tu cotización en el catálogo →',
    project: 'Tu obra',
    projectPh: 'Ubicación, etapa, tipologías, qué terminaciones buscás…',
  },

  quote: {
    eyebrow: 'Cotización',
    title: 'Pedí tu cotización.',
    lead: 'Revisá lo que elegiste y dejanos tus datos. Te preparamos una cotización del producto y, si la pedís, de la instalación.',
    empty: 'Todavía no elegiste modelos. Podés pedir tu cotización igual o elegir modelos antes.',
    toCatalog: 'Ver el catálogo',
    moreModels: 'Sumá más modelos desde el catálogo',
    formTitle: 'Tus datos y tu obra.',
    /** Banda al final del catálogo que lleva a la página de cotización. */
    bandTitle: (n: number) => (n ? `Tenés ${pl(n, 'modelo', 'modelos')} en tu selección.` : 'Podés pedir tu cotización con modelos elegidos o sin ellos.'),
    phonePh: 'Ej.: 11 5555 0000',
    location: 'Ubicación de la obra',
    locationPh: 'Ej.: Palermo, CABA',
    size: 'Tamaño aproximado',
    sizeHint: '(unidades o m²)',
    sizePh: 'Ej.: 24 unidades o 1.800 m²',
    rooms: 'Ambientes que te interesan',
    msg: 'Algo más que quieras contarnos',
    msgPh: 'Etapa de la obra, fechas, tipologías…',
    sumSite: (ubic: string) => `Obra en ${ubic}`,
    sumModels: (n: number, codes: string) => `${pl(n, 'modelo', 'modelos')}: ${codes}`,
    sumNoModels: 'Sin modelos elegidos',
  },

  summary: {
    close: 'Cerrar resumen',
    intro: 'Revisá lo que elegiste. Lo enviamos junto con tu consulta.',
    empty: 'Todavía no elegiste modelos. Recorré el edificio y configurá lo que te interese.',
    edit: 'Editar',
    remove: 'Quitar',
    removeAria: (name: string, code: string) => `Quitar ${name} ${code}`,
  },

  featured: {
    aria: 'Destacados',
    slide: (i: number, n: number) => `${i} de ${n}`,
    quote: 'Armá tu cotización',
    sheet: 'Ver ficha',
    /** Mensaje que se precarga en el pedido cuando la familia todavía no está en el catálogo. */
    ask: (name: string, code: string) => `Me interesa ${name} (${code}). Cantidad y medidas de los vanos: `,
    items: {
      'TB-JY-LA03': {
        tab: 'Oscilobatiente', kind: 'Ventana de abrir · Aluminio', title: ['Oscilobatiente ', 'línea 75'],
        lead: 'Abre inclinada para ventilar con seguridad, o de abrir para limpiar.',
        attrs: ['Inclinada o de abrir', 'DVH de serie, triple opcional', 'Burletes de EPDM'],
      },
      'TB-JY-LC06': {
        tab: 'Puerta corrediza', kind: 'Puerta corrediza · Aluminio', title: ['Puerta corrediza ', 'de 2 hojas'],
        lead: 'Perfil angosto para que domine el vidrio. Para livings y salidas a balcón.',
        attrs: ['Perfil angosto', 'Cortina en el vidrio, opcional', 'Burletes de EPDM'],
      },
      'TB-JY-LA02': {
        tab: 'Proyectante', kind: 'Ventana de abrir · Aluminio', title: ['Proyectante ', 'línea 75'],
        lead: 'Abre hacia afuera con bisagra arriba. La proyectante de gama alta, con marco robusto.',
        attrs: ['Abre hacia afuera', 'DVH de serie, triple opcional', 'Burletes de EPDM'],
      },
    } as Record<string, { tab: string; kind: string; title: [string, string]; lead: string; attrs: string[] }>,
  },

  catalog: {
    eyebrow: 'Catálogo',
    title: 'Armá tu cotización.',
    lead: 'Elegí cada terminación, configurala hasta el modelo exacto y sumala a tu cotización. Tocá el edificio o usá los filtros.',
    testData: (date: string) => `Datos de prueba: el catálogo todavía no está confirmado. Actualizado el ${date}.`,
    stageHint: 'Corte · tocá un ambiente o un elemento',
    byTrade: 'Filtrar por rubro',
    byRoom: 'Filtrar por ambiente',
    all: 'Todos',
    allF: 'Todas',
    category: 'Categoría',
    width: 'Ancho de mueble',
    search: 'Buscar',
    searchPh: 'Nombre o código TB',
    byColor: 'Filtrar por color',
    clear: 'Limpiar filtros',
    inQuote: (k: number) => `✓ ${k} en tu cotización · Agregar otro`,
    configure: 'Configurar y agregar',
    more: (n: number) => `Ver más (${n})`,
    notInFilters: (q: string, n: number) => `“${q}” no está en los filtros elegidos, pero hay ${pl(n, 'familia', 'familias')} en todo el catálogo.`,
    searchAll: 'Buscar en todo el catálogo',
    none: 'No encontramos familias con esos filtros.',
    seeAll: 'Ver todo el catálogo',
  },

  recorrido: {
    close: 'Cerrar',
    armar: { cocina: 'Armá tu cocina', bano: 'Armá tu baño', balcon: 'Armá tu balcón', vestidor: 'Armá tu vestidor', aberturas: 'Armá tus aberturas' } as Record<RecId, string>,
    armarTitulo: 'O armalo paso a paso',
    mapaAria: { cocina: 'Pasos de tu cocina', bano: 'Pasos de tu baño', balcon: 'Pasos de tu balcón', vestidor: 'Pasos de tu vestidor', aberturas: 'Pasos de tus aberturas' } as Record<RecId, string>,
    pasos: {
      'cocina-bacha': 'Bacha', 'cocina-griferia': 'Grifería', 'cocina-accesorios': 'Accesorios de bacha',
      'cocina-bajo-mesada': 'Bajo mesada', 'cocina-columnas': 'Columnas y despenseros', 'cocina-alacenas': 'Alacenas',
      'cocina-especieros': 'Especieros y canastos de puerta', 'cocina-lavadero': 'Lavadero',
      'bano-mampara': 'Mampara', 'bano-herrajes': 'Herrajes de mampara', 'bano-griferia': 'Grifería', 'bano-bacha': 'Bacha',
      'balcon-barandas': 'Barandas', 'balcon-postes': 'Postes', 'balcon-pasamanos': 'Pasamanos',
      'balcon-puertas': 'Puertas de vidrio', 'balcon-fachadas': 'Fachadas y aleros', 'balcon-otros': 'Otros',
      vestidor: 'Vestidor',
      'aberturas-corredizas': 'Corredizas', 'aberturas-ventanas': 'Ventanas de abrir', 'aberturas-batientes': 'Batientes',
    } satisfies Record<PasoId, string>,
    nodoAria: (i: number, n: number, paso: string, estado: string) => `Paso ${i} de ${n}: ${paso}, ${estado}`,
    estados: { actual: 'paso actual', elegido: 'con algo elegido', vacio: 'sin elegir' },
    elegiFamilia: 'Elegí una familia. Para saltear este paso, tocá otro en el mapa.',
    chipsAria: 'Filtrar por categoría',
    todas: 'Todas',
    enSeleccion: (k: number) => `✓ ${k} en tu selección`,
    volverA: (paso: string) => `‹ ${paso}`,
    otraMedida: (fam: string) => `+ Otra medida de ${fam}`,
    subpasos: { base: 'Medida o modelo', niveles: 'Niveles', color: 'Color', variante: 'Variante', confirmar: 'Revisá y agregá' },
    preguntas: { base: '¿Qué medida o modelo?', niveles: '¿Cuántos niveles?', color: '¿En qué color?', variante: '¿Qué variante?', confirmar: 'Revisá y agregalo' },
    puntosAria: 'Subpasos',
    puntoAria: (i: number, n: number, sub: string) => `${sub}, ${i} de ${n}`,
    add: 'Agregar a mi cotización',
    update: 'Actualizar en mi cotización',
    agregadoAria: (code: string, n: number) => `${code} agregado. ${pl(n, 'modelo', 'modelos')} en tu selección.`,
    nota: 'Agregar una nota',
    notaPh: 'Ej.: otra medida, otro color o cantidades por tipología.',
    code: 'Código',
    materials: 'Materiales:',
    loading: 'Cargando modelos…',
    loadError: 'No pudimos cargar los modelos. Revisá la conexión y volvé a abrir la familia.',
    searchPh: 'Buscar medida, detalle o código',
    searchAria: 'Buscar medida',
    variants: (n: number) => `${n} variantes`,
    noMatch: (q: string) => `Ninguna medida coincide con «${q}».`,
    cierreTitulo: { cocina: 'Tu cocina, lista.', bano: 'Tu baño, listo.', balcon: 'Tu balcón, listo.', vestidor: 'Tu vestidor, listo.', aberturas: 'Tus aberturas, listas.' } as Record<RecId, string>,
    cierreLead: 'Esto es lo que elegiste. Podés cambiarlo cuando quieras.',
    cierreVacio: 'Todavía no elegiste nada acá. Tocá un paso en el mapa para empezar.',
    seguir: 'Seguí armando',
    volverCatalogo: 'Volver al catálogo',
    mas: (k: number) => `+${k}`,
    salir: 'Salir',
    salirAria: 'Salir. Lo que elegiste queda guardado.',
  },

  family: {
    crumbsAria: 'Ruta',
    facts: { code: 'Código TB', category: 'Categoría', room: 'Ambiente', models: 'Modelos', colors: 'Colores', widths: 'Anchos de mueble' },
    configure: 'Configurar y sumar a mi cotización',
    toCatalog: 'Ver todo el catálogo',
    modelsTitle: 'Modelos',
    modelsLead: 'Cada modelo tiene su código TB. Elegilo paso a paso o nombralo en tu pedido de cotización.',
    dataLang: '',
    cols: { code: 'Código TB', size: 'Medida o modelo', dims: 'Medidas (mm)', options: 'Opciones', detail: 'Detalle' },
    related: 'Más de esta categoría',
    metaTitle: (name: string, cat: string) => `${name} · ${cat} · TECNO.BUILD`,
    metaDesc: (desc: string, n: number) => `${desc} ${pl(n, 'modelo', 'modelos')} con código TB. Importación directa de fábrica. Precio a cotizar.`.trim(),
  },

  building: {
    aria: 'Corte de un edificio de planta baja, siete pisos y azotea. Cada par de pisos muestra un ambiente: balcones y escaleras abajo, después cocinas, baños y vestidores arriba.',
    ground: 'PB',
    floor: (n: number) => `P${n}`,
    roof: 'AZ',
    decimal: ',',
  },
};

export type Dict = typeof es;
