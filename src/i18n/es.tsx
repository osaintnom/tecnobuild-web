// Textos del sitio en español (rioplatense, con vos). Fuente de verdad del copy: ver CLAUDE.md.
// en.tsx tiene que tener exactamente las mismas claves (lo controla el tipo Dict).
import { EtgLink, PdLink } from '@/components/EtgLink';
import { pend, prop } from '@/content/pendiente';
import type { PasoId, RecId } from '@/content/pasos';

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const es = {
  meta: {
    pageTitles: { about: 'Nosotros · TECNO.BUILD', what: 'Qué hacemos · TECNO.BUILD', projects: 'Proyectos · TECNO.BUILD' },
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
    home: 'Inicio',
    nav: { about: 'Nosotros', what: 'Qué hacemos', projects: 'Proyectos', catalog: 'Catálogo' },
    navAria: 'Principal',
    about: 'Quiénes somos',
    catalog: 'Catálogo',
    selectionAria: (n: number) => `Tu selección: ${pl(n, 'modelo', 'modelos')}`,
    seeCatalog: 'Ver catálogo',
    quote: 'Cotizar',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menuAria: 'Menú',
    langGroup: 'Idioma',
    langAria: 'Read in English',
  },

  hero: {
    title: ['Importación directa', 'de China para tu obra.'],
    lead: 'Especializados en vidrio y aluminio. Traemos lo que necesites.',
    kicker: 'Importación de terminaciones de obra:',
    cats: ['Barandas', 'Ventanas', 'Mamparas'],
    more: '+ Más',
    stripK: 'Del catálogo',
    stripAll: 'Ver el catálogo completo',
    // Rótulo propio para la franja cuando el nombre del catálogo es una pieza (p. ej. «Spigots para vidrio»)
    stripRail: { cat: 'Barandas', name: 'Barandas de vidrio' },
  },

  // Portada v2: cinco bloques, una pregunta cada uno. Lo marcado pend(...) espera texto aprobado (docs/textos-portada.md).
  // Oficinas: solo Hong Kong y Buenos Aires (Shenzhen es zona de fábricas; Miami no va). Ver docs/textos-portada.md.
  footer: {
    offices: [
      { city: 'Hong Kong', role: 'Búsqueda de fábricas' },
      { city: 'Buenos Aires', role: 'Venta e instalación · AMBA' },
    ],
  },

  home: {
    more: {
      about: prop('Para saber más, andá a Nosotros.'),
      what: prop('Para saber más, andá a Qué hacemos.'),
      projects: prop('Para saber más, andá a Proyectos.'),
    },
    illustrative: 'Imagen ilustrativa',
    heroAlt: 'Torres en construcción con grúas, al atardecer',
    // 2 · ¿Qué traen? (propuesta de Negocio, 18/12/2026)
    products: {
      title: prop('Lo que traemos.'),
      lead: prop('Hoy nos especializamos en vidrio y aluminio.'),
      items: [
        { id: 'barandas', name: 'Barandas', desc: prop('Para exterior, balcón y escalera, de hierro o aluminio.'), alt: 'Baranda de vidrio en un balcón' },
        { id: 'ventanas', name: prop('Ventanas y cerramientos'), desc: prop('De PVC o aluminio, con o sin rotura de puente térmico, con vidrio simple o doble (DVH).'), alt: 'Fachada de edificio con ventanas' },
        { id: 'mamparas', name: prop('Mamparas de baño'), desc: prop('De vidrio simple, con detalles de aluminio o PVC.'), alt: 'Mampara de vidrio en un baño' },
      ],
      alsoK: prop('También traemos'),
      also: ['Puertas', 'Pisos', 'Cocinas', 'Baños'],
      // Lista abierta (decisión del usuario, 18/12/2026): se suma la línea propuesta por Negocio.
      alsoMore: prop('Si necesitás otra terminación, la buscamos.'),
    },
    // 3 · ¿Cómo lo hacen? Los 7 pasos y la bajada son propuesta; el recorrido de China está aprobado (18/12/2026).
    how: {
      title: prop('Del pedido a tu obra.'),
      lead: prop('Seguimos tu pedido en China y en la Argentina.'),
      routeAria: 'Los pasos del pedido, de la reunión a la instalación',
      steps: [
        prop('Reunión'), prop('Propuesta'), prop('Muestras'), prop('Validación en Shenzhen'),
        prop('Envío'), prop('Entrega en obra'), prop('Instalación, si la sumás'),
      ],
      chinaK: 'Nuestro equipo está en China.',
      china: [
        { title: 'Contacto directo.', body: 'Nuestro equipo habla con la fábrica y está ahí, al servicio de tu pedido.' },
        { title: 'Visita y muestras.', body: 'Viajamos, analizamos y traemos muestras antes de decidir.' },
        { title: 'Validación en Shenzhen.', body: <>Con tu pedido en firme, lo revisamos en Shenzhen, junto a <PdLink />.</> },
        { title: 'Control contra el plano.', body: 'Verificamos materiales y embalaje, y volvemos a medir.' },
        { title: 'Envío.', body: 'Recién cuando está en condiciones, sale hacia tu obra.' },
      ],
      argK: prop('En la Argentina'),
      // Sin confirmar (ingeniería de instalación, seguimiento de obra): no se publica ningún texto.
      arg: [
        { title: pend('Argentina · ítem 1 (sin confirmar)'), body: pend('1 línea') },
        { title: pend('Argentina · ítem 2 (sin confirmar)'), body: pend('1 línea') },
        { title: pend('Argentina · ítem 3 (sin confirmar)'), body: pend('1 línea') },
      ],
      photoChina: 'Corte de un perfil de ventana en un taller',
      photoArg: 'Grúas de una obra al atardecer',
      map: { aria: 'Mapa: de Shenzhen a Buenos Aires, el recorrido de tu pedido', listAria: 'Lugares del recorrido', roles: { 'Hong Kong': 'Búsqueda de fábricas', Shenzhen: 'Zona de fábricas', 'Buenos Aires': 'Venta e instalación · AMBA' } },
      photoRoute: 'Puerto de contenedores con grúas',
    },
    // 4 · ¿Por qué confiar?
    trust: {
      title: 'De la tecnología a la obra.',
      lead: 'Después de más de 20 años importando tecnología, en 2026 abrimos una nueva rama: TECNO.BUILD, con terminaciones de obra.',
      group: <>Parte de <EtgLink />. Un grupo que importa desde China desde 2004.</>,
      clientsK: prop('Ya trabajamos con'),
      clients: [
        { name: 'Sentire', url: 'https://sentire.com.ar/', logo: '/clientes/sentire.svg', w: 284, h: 103, what: 'Barandas y puertas', year: '2026–2027' },
        { name: 'Jofranja', url: 'http://jofranja.com.ar/', logo: '/clientes/jofranja.png', w: 446, h: 128, what: 'Barandas y ventanas', year: '2026–2027' },
      ],
      chart: { legend: prop('Buscamos la mejor calidad al menor costo posible.'), x: prop('Costo'), y: prop('Calidad'), aria: 'Esquema sin cifras: buscamos el punto de más calidad con menos costo.' },
    },
    // 5 · Agendá una reunión
    meeting: {
      title: 'Hablemos de tu obra.',
      lead: prop('Agendá una reunión y vemos qué necesitás.'),
      send: 'Agendá una reunión',
    },
  },

  // Páginas interiores (Nosotros, Qué hacemos, Proyectos). Diseño y medidas: docs/diseno-paginas.md. Todo lo que no figura aprobado
  // en docs/textos-portada.md está como pend(...) hasta que Negocio lo entregue.
  pages: {
    pendingPhoto: 'Foto pendiente',
    about: {
      heroTitle: pend('Nosotros · título (1–2 líneas)'),
      heroLead: pend('Nosotros · bajada (1–2 frases)'),
      heroAlt: 'Grúas de una obra al atardecer',
      timelineTitle: pend('Trayectoria · título'),
      timeline: [
        { year: '2004', title: pend('hito (≤4 palabras)'), body: pend('1 línea') },
        { year: pend('año'), title: pend('hito (≤4 palabras)'), body: pend('1 línea') },
        { year: '2026', title: pend('hito (≤4 palabras)'), body: pend('1 línea') },
      ],
      groupTitle: pend('El grupo · título'),
      group: [
        { name: <EtgLink />, body: 'Un grupo que importa desde China desde 2004.' },
        { name: 'Eurocase', body: 'Empresa de tecnología, líder en importación de notebooks y tablets.' },
        { name: <PdLink />, body: 'Trabajamos junto a ellos en Shenzhen.' },
      ],
      teamTitle: pend('Equipo · título'),
      team: [
        { name: 'Axel Saintnom', initials: 'AS', big: true, role: pend('cargo (≤4 palabras)'), body: pend('1 línea') },
        { name: 'Olivier Saint Nom', initials: 'OS', big: true, role: pend('cargo (≤4 palabras)'), body: pend('1 línea') },
        { name: 'Facundo Llamedo', initials: 'FL', big: true, role: pend('cargo (≤4 palabras)'), body: pend('1 línea') },
        { name: 'David', initials: 'D', big: false, role: pend('cargo'), body: pend('1 línea') },
        { name: 'Jerry', initials: 'J', big: false, role: pend('cargo'), body: pend('1 línea') },
      ],
      officesTitle: pend('Oficinas · título'),
      mapAria: 'Mapa: oficinas en Hong Kong y Buenos Aires, y la zona de fábricas de Shenzhen',
      offices: [
        { city: 'Hong Kong', role: 'Búsqueda de fábricas', body: pend('1 línea') },
        { city: 'Buenos Aires', role: 'Venta e instalación · AMBA', body: pend('1 línea') },
      ],
    },
    what: {
      heroTitle: pend('Qué hacemos · título (1–2 líneas)'),
      heroLead: pend('Qué hacemos · bajada (1–2 frases)'),
      heroAlt: 'Puerto de contenedores con grúas',
      mapTitle: pend('Mapa · título'),
      stagesTitle: pend('Etapas · título'),
      stages: [
        { body: pend('etapa 1 (hasta 40 palabras)'), photo: '/fotos/obra-1.jpg', alt: 'Torres en construcción con grúas, al atardecer' },
        { body: pend('etapa 2 (hasta 40 palabras)'), photo: '/fotos/taller-corte.jpg', alt: 'Corte de un perfil de ventana en un taller' },
        { body: pend('etapa 3 (hasta 40 palabras)'), photo: '/fotos/taller-muestra.jpg', alt: 'Muestra de un marco de aluminio negro' },
        { body: pend('etapa 4 (hasta 40 palabras)'), photo: '/fotos/taller-marco.jpg', alt: 'Manos con la sección de un marco' },
        { body: pend('etapa 5 (hasta 40 palabras)'), photo: '/fotos/logistica.jpg', alt: 'Puerto de contenedores con grúas' },
        { body: pend('etapa 6 (hasta 40 palabras)'), photo: '/fotos/obra-2.jpg', alt: 'Grúas de una obra al atardecer' },
        { body: pend('etapa 7 (hasta 40 palabras)'), photo: '/fotos/baranda-escalera.jpg', alt: 'Baranda de vidrio en una escalera' },
      ],
      installTitle: pend('Instalación opcional · título'),
      installBody: pend('Instalación opcional · 2–3 frases'),
      installAlt: 'Baranda de vidrio en un balcón',
    },
    projects: {
      heroTitle: pend('Proyectos · título (1–2 líneas)'),
      heroLead: pend('Proyectos · bajada (1–2 frases)'),
      heroAlt: 'Fachada de un edificio con ventanas',
      items: [
        { name: 'Sentire', url: 'https://sentire.com.ar/', logo: '/clientes/sentire.svg', w: 284, h: 103, what: 'Barandas y puertas', year: '2026–2027', body: pend('2–3 frases (≤45 palabras)') },
        { name: 'Jofranja', url: 'http://jofranja.com.ar/', logo: '/clientes/jofranja.png', w: 446, h: 128, what: 'Barandas y ventanas', year: '2026–2027', body: pend('2–3 frases (≤45 palabras)') },
      ],
    },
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
