// Site copy in English. Same keys as es.tsx (checked by the Dict type).
// Written as English copy, not translated line by line: natural phrasing, confident and factual,
// no superlatives. Same claims and limits as the Spanish site (see CLAUDE.md).
// Vocabulary: "fit-out" for "terminaciones"; "site" or "project" for "obra"; "Greater Buenos Aires" for AMBA.
import { EtgLink } from '@/components/EtgLink';
import type { Dict } from './es';

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const en: Dict = {
  meta: {
    homeTitle: 'Imported building fit-out for Argentina · TECNO.BUILD',
    homeDesc: 'Imported fit-out for developers and builders: flooring, doors, kitchens and bathrooms. Sourced at the factory and shipped direct. Optional installation across Greater Buenos Aires.',
    catalogTitle: 'Catalog: sinks, faucets, hardware, shower enclosures and railings · TECNO.BUILD',
    catalogDesc: 'Sinks, faucets, kitchen and closet hardware, shower enclosures and railings, shipped direct from the factory. Configure each model and request a quote.',
    quoteTitle: 'Request a quote for building fit-out · TECNO.BUILD',
    quoteDesc: 'Request a quote for fit-out shipped direct from the factory for your project in Greater Buenos Aires, with the models you picked in the catalog or without them. Optional installation.',
    ogLocale: 'en_US',
  },

  common: {
    buildYourProject: 'Build your quote',
    contactUs: 'Get in touch',
    priceOnRequest: 'Price on request',
    yourSelection: 'Your selection',
    requestQuote: 'Request a quote',
    keepBrowsing: 'Keep browsing',
    optional: '(optional)',
    models: (n: number) => pl(n, 'model', 'models'),
    families: (n: number) => pl(n, 'product line', 'product lines'),
    colors: (n: number) => pl(n, 'color', 'colors'),
    levels: (n: number | string) => `${n} tiers`,
    and: 'and',
  },

  chrome: {
    homeAria: 'TECNO.BUILD, home',
    navAria: 'Main',
    about: 'About',
    catalog: 'Catalog',
    selectionAria: (n: number) => `Your selection: ${pl(n, 'model', 'models')}`,
    seeCatalog: 'View catalog',
    quote: 'Get a quote',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuAria: 'Menu',
    chaptersAria: 'Sections',
    langGroup: 'Language',
    langAria: 'Ver en español',
    chapters: {
      quienes: 'About', origen: 'Supply chain', responsable: 'Single source',
      edificio: 'The building', empresas: 'Clients', dudas: 'FAQ', contacto: 'Contact',
    },
  },

  hero: {
    title: ['Built with', 'the world.'],
    lead: 'Straight from the factory, with a single point of responsibility from purchase to your site.',
    kicker: 'Imported fit-out for new developments:',
    cats: ['Flooring & wall cladding', 'Doors', 'Kitchens', 'Bathrooms'],
    more: '+ More',
    stripK: 'From the catalog',
    stripAll: 'See the full catalog',
    stripRail: { cat: 'Railings', name: 'Glass railings' },
  },

  offices: [
    { city: 'Hong Kong', role: 'Factory sourcing' },
    { city: 'Shenzhen', role: 'Manufacturing hub' },
    { city: 'Miami', role: 'Administration' },
    { city: 'Buenos Aires', role: 'Sales & installation · Greater Buenos Aires' },
  ],

  about: {
    eyebrow: 'About',
    title: 'Your building’s fit-out, sourced at the factory.',
    lead: (
      <>
        TECNO.BUILD is part of <EtgLink />, which has been importing computer products since 2001.
        We work with developers and builders.
      </>
    ),
    pillars: [
      { k: 'Sourcing', title: 'We select the factories', body: 'We find them from Hong Kong, visit them in Shenzhen and test samples before committing to volume.' },
      { k: 'Import', title: 'We ship it direct', body: 'We buy at the source and ship straight from the factory to Argentina. The paperwork is on us.' },
      { k: 'Site', title: 'We deliver to your site', body: 'We deliver to your site. Need it installed? We can do that too, working with specialists across Greater Buenos Aires.' },
    ],
    placesAria: 'Our offices',
  },

  origin: {
    eyebrow: 'Supply chain',
    title: 'From the factory floor to your site.',
    lead: 'Every order takes this route. We track each stage and keep you posted along the way.',
    signK: 'Tracking',
    sign: 'One point of contact for the whole journey, so you always know where your material is.',
    notice: 'Status update',
    stops: [
      { place: 'Hong Kong', title: 'Factory sourcing', body: 'We find and vet the right factory for each product, and test samples before buying in volume.', estado: 'Samples approved' },
      { place: 'Shenzhen, China', title: 'Production', body: 'Many of our factories are in Shenzhen. We visit them and coordinate production of your order with each one.', estado: 'In production' },
      { place: 'Port of origin', coord: 'China', title: 'Shipping', body: 'We coordinate loading and shipping. Your material travels straight from the factory to Argentina.', estado: 'Shipped' },
      { place: 'At sea', coord: 'Ocean', title: 'Tracking', body: 'We follow the shipment all the way. A single point of contact tells you exactly where your material is.', estado: 'In transit' },
      { place: 'Buenos Aires', title: 'Import & customs', body: 'We handle the import and customs clearance. No paperwork on your side.', estado: 'Cleared' },
    ],
    arriveTop: 'Hong Kong → Shenzhen → Buenos Aires · factory direct',
    arrivePlace: 'Your site  ·  Greater Buenos Aires',
    arriveTitle: 'Delivered to your site.',
    arriveSub: 'We deliver on the agreed schedule. Installation is optional: add it and we take care of it.',
  },

  responsible: {
    eyebrow: 'Single source',
    title: 'Every product. One point of responsibility.',
    manyTitle: 'With several suppliers',
    many: ['A quote for every trade', 'A schedule for every trade', 'A crew for every trade', 'No one accountable for the whole'],
    oneTitle: 'With TECNO.BUILD',
    one: ['One quote', 'One delivery plan', 'Optional installation', 'One partner, start to finish'],
    price: 'And because we buy at the source, the balance of price and quality works in your favor.',
    lines: ['Flooring', 'Doors', 'Kitchens', 'Bathrooms', '+ More'],
    supplier: (n: number) => `Supplier ${n}`,
    figAria: 'One line per category, each leading to a different supplier, converging into a single orange line: TECNO.BUILD.',
  },

  showcase: {
    eyebrow: 'Catalog',
    title: 'Your building, floor by floor.',
    lead: 'In the catalog you pick each product on a section of the building, configure it and add it to your quote.',
    cta: 'Build your quote',
  },

  clients: {
    eyebrow: 'Who we work with',
    title: 'Already building with us.',
    tagsAria: 'What we supplied',
  },

  faq: {
    eyebrow: 'FAQ',
    items: [
      {
        q: 'I haven’t heard of you.',
        a: (
          <>
            That’s fair: TECNO.BUILD is a new name, launched in mid-2026. But <b>we’ve been importing with <EtgLink /> since
            2001, bringing in computer products</b>. Now we’re putting that experience to work in construction, with a clear aim:
            take the work out of finding suppliers and importing, and bring down the cost of building.
            We select the factories, test the samples and deliver <b>excellent-quality fit-out at the best price</b>,
            straight from the source to your site.
          </>
        ),
      },
      {
        q: 'What if there are delays?',
        a: <>We track every order from factory to site: production, shipping, transit and customs. <b>You have a single point of contact</b> who keeps you updated at every stage.</>,
      },
      {
        q: 'What if something goes wrong?',
        a: <><b>You call us.</b> We answer for what we supply and, if we install it too, for the installation. No product supplier and installer blaming each other.</>,
      },
    ],
  },

  forms: {
    errName: 'Please enter your name.',
    errPhone: 'Please leave a phone or WhatsApp number so we can reach you.',
    errLocation: 'Please tell us where the project is.',
    name: 'Name',
    phone: 'Phone or WhatsApp',
    company: 'Company',
    send: 'Send',
    floors: 'Number of floors',
    floorsPh: 'e.g. Ground + 8',
    link: 'Link to the project',
    linkPh: 'Website, renders, drawings on Drive, or Instagram',
    sending: 'Sending…',
    errSend: (m: string) => `We couldn’t send your message. Please try again or email us at ${m}.`,
    protoNote: 'Preview version: this form doesn’t send data yet.',
    sentK: 'Message sent',
    sentTitle: 'Thanks, we’ve received your message. We’ll get in touch to answer your questions and prepare your quote.',
    sendAnother: 'Send another message',
    preferWrite: 'Prefer email?',
    copyMail: 'Copy email',
    mailCopied: 'Email copied.',
    copyMailFallback: (m: string) => `Copy our email: ${m}`,
    whatsapp: 'WhatsApp:',
    whatsappPending: 'number coming soon',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Tell us about your project.',
    lead: 'Leave your details and we’ll get in touch to answer your questions and put together your quote.',
    toCatalog: 'Build your quote in the catalog →',
    project: 'Your project',
    projectPh: 'Location, stage, unit types, the products you’re after…',
  },

  quote: {
    eyebrow: 'Quote',
    title: 'Request a quote.',
    lead: 'Review what you picked and leave your details. We’ll prepare a quote for the products and, if you want it, installation.',
    empty: 'You haven’t picked any models yet. You can request a quote anyway or pick models first.',
    toCatalog: 'View the catalog',
    moreModels: 'Add more models from the catalog',
    formTitle: 'Your details and your project.',
    bandTitle: (n: number) => (n ? `You have ${pl(n, 'model', 'models')} in your selection.` : 'You can request a quote with or without models picked.'),
    phonePh: 'e.g. +54 11 5555 0000',
    location: 'Project location',
    locationPh: 'e.g. Palermo, Buenos Aires',
    size: 'Approximate size',
    sizeHint: '(units or m²)',
    sizePh: 'e.g. 24 units or 1,800 m²',
    rooms: 'Areas you’re interested in',
    msg: 'Anything else we should know',
    msgPh: 'Project stage, timeline, unit types…',
    sumSite: (ubic: string) => `Project in ${ubic}`,
    sumModels: (n: number, codes: string) => `${pl(n, 'model', 'models')}: ${codes}`,
    sumNoModels: 'No models selected',
  },

  summary: {
    close: 'Close summary',
    intro: 'Review your selection. We’ll send it along with your request.',
    empty: 'You haven’t picked any models yet. Explore the building and configure what you need.',
    edit: 'Edit',
    remove: 'Remove',
    removeAria: (name: string, code: string) => `Remove ${name} ${code}`,
  },

  featured: {
    aria: 'Featured',
    slide: (i: number, n: number) => `${i} of ${n}`,
    quote: 'Build your quote',
    sheet: 'See product line',
    ask: (name: string, code: string) => `I'm interested in the ${name} (${code}). Quantity and opening sizes: `,
    items: {
      'TB-JY-LA03': {
        tab: 'Tilt & turn', kind: 'Opening window · Aluminum', title: ['Tilt & turn, ', 'series 75'],
        lead: 'Tilts in to ventilate safely, or swings open for cleaning.',
        attrs: ['Tilt or turn', 'Double glazing standard, triple optional', 'EPDM gaskets'],
      },
      'TB-JY-LC06': {
        tab: 'Sliding door', kind: 'Sliding door · Aluminum', title: ['Sliding door, ', 'two panels'],
        lead: 'A slim profile that lets the glass take over. For living rooms and balcony exits.',
        attrs: ['Slim profile', 'Blinds inside the glass, optional', 'EPDM gaskets'],
      },
      'TB-JY-LA02': {
        tab: 'Awning', kind: 'Opening window · Aluminum', title: ['Awning window, ', 'series 75'],
        lead: 'Opens outward, hinged at the top. Our high-end awning, with a sturdy frame.',
        attrs: ['Opens outward', 'Double glazing standard, triple optional', 'EPDM gaskets'],
      },
    },
  },

  catalog: {
    eyebrow: 'Catalog',
    title: 'Build your quote.',
    lead: 'Pick each product, configure it down to the exact model and add it to your quote. Tap the building or use the filters.',
    testData: (date: string) => `Sample data: the catalog isn’t final yet. Last updated ${date}.`,
    stageHint: 'Section · tap an area or a product',
    byTrade: 'Filter by trade',
    byRoom: 'Filter by area',
    all: 'All',
    allF: 'All',
    category: 'Category',
    width: 'Cabinet width',
    search: 'Search',
    searchPh: 'Name or TB code',
    byColor: 'Filter by color',
    clear: 'Clear filters',
    inQuote: (k: number) => `✓ ${k} in your quote · Add another`,
    configure: 'Configure & add',
    more: (n: number) => `Show more (${n})`,
    notInFilters: (q: string, n: number) => `No match for “${q}” with these filters, but there ${n === 1 ? 'is' : 'are'} ${pl(n, 'product line', 'product lines')} across the full catalog.`,
    searchAll: 'Search the full catalog',
    none: 'Nothing matches these filters.',
    seeAll: 'View the full catalog',
  },

  recorrido: {
    close: 'Close',
    armar: { cocina: 'Build your kitchen', bano: 'Build your bathroom', balcon: 'Build your balcony', vestidor: 'Build your walk-in closet', aberturas: 'Build your windows & doors' },
    armarTitulo: 'Or build it step by step',
    mapaAria: { cocina: 'Kitchen steps', bano: 'Bathroom steps', balcon: 'Balcony steps', vestidor: 'Walk-in closet steps', aberturas: 'Windows & doors steps' },
    pasos: {
      'cocina-bacha': 'Sink', 'cocina-griferia': 'Faucet', 'cocina-accesorios': 'Sink accessories',
      'cocina-bajo-mesada': 'Base cabinet', 'cocina-columnas': 'Pull-outs & pantry', 'cocina-alacenas': 'Wall cabinets',
      'cocina-especieros': 'Spice racks & door baskets', 'cocina-lavadero': 'Laundry sink',
      'bano-mampara': 'Shower enclosure', 'bano-herrajes': 'Enclosure hardware', 'bano-griferia': 'Faucet', 'bano-bacha': 'Basin',
      'balcon-barandas': 'Railings', 'balcon-postes': 'Posts', 'balcon-pasamanos': 'Handrails',
      'balcon-puertas': 'Glass doors', 'balcon-fachadas': 'Facades & canopies', 'balcon-otros': 'More',
      vestidor: 'Walk-in closet',
      'aberturas-corredizas': 'Sliding', 'aberturas-ventanas': 'Opening windows', 'aberturas-batientes': 'Casements',
    },
    nodoAria: (i: number, n: number, paso: string, estado: string) => `Step ${i} of ${n}: ${paso}, ${estado}`,
    estados: { actual: 'current step', elegido: 'picked', vacio: 'not picked yet' },
    elegiFamilia: 'Pick a product line. To skip this step, tap another one on the map.',
    chipsAria: 'Filter by category',
    todas: 'All',
    enSeleccion: (k: number) => `✓ ${k} in your selection`,
    volverA: (paso: string) => `‹ ${paso}`,
    otraMedida: (fam: string) => `+ Another size of ${fam}`,
    subpasos: { base: 'Size or model', niveles: 'Tiers', color: 'Color', variante: 'Variant', confirmar: 'Review and add' },
    preguntas: { base: 'Which size or model?', niveles: 'How many tiers?', color: 'Which color?', variante: 'Which variant?', confirmar: 'Review and add it' },
    puntosAria: 'Sub-steps',
    puntoAria: (i: number, n: number, sub: string) => `${sub}, ${i} of ${n}`,
    add: 'Add to my quote',
    update: 'Update in my quote',
    agregadoAria: (code: string, n: number) => `${code} added. ${pl(n, 'model', 'models')} in your selection.`,
    nota: 'Add a note',
    notaPh: 'e.g. a different size or color, or quantities per unit type.',
    code: 'Code',
    materials: 'Materials:',
    loading: 'Loading models…',
    loadError: 'We couldn’t load the models. Check your connection and try opening this product line again.',
    searchPh: 'Search by size, detail or code',
    searchAria: 'Search sizes',
    variants: (n: number) => `${n} variants`,
    noMatch: (q: string) => `No sizes match “${q}”.`,
    cierreTitulo: { cocina: 'Your kitchen is set.', bano: 'Your bathroom is set.', balcon: 'Your balcony is set.', vestidor: 'Your walk-in closet is set.', aberturas: 'Your windows & doors are set.' },
    cierreLead: 'Here’s what you picked. You can change it anytime.',
    cierreVacio: 'Nothing picked here yet. Tap a step on the map to start.',
    seguir: 'Keep building',
    volverCatalogo: 'Back to the catalog',
    mas: (k: number) => `+${k}`,
    salir: 'Exit',
    salirAria: 'Exit. Your picks stay saved.',
  },

  family: {
    crumbsAria: 'Breadcrumb',
    facts: { code: 'TB code', category: 'Category', room: 'Room', models: 'Models', colors: 'Colors', widths: 'Cabinet widths' },
    configure: 'Configure and add to my quote',
    toCatalog: 'See the full catalog',
    modelsTitle: 'Models',
    modelsLead: 'Every model has its own TB code. Pick it step by step or mention it in your quote request.',
    dataLang: 'Sizes and model details are shown in Spanish.',
    cols: { code: 'TB code', size: 'Size or model', dims: 'Dimensions (mm)', options: 'Options', detail: 'Details' },
    related: 'More in this category',
    metaTitle: (name: string, cat: string) => `${name} · ${cat} · TECNO.BUILD`,
    metaDesc: (desc: string, n: number) => `${desc} ${pl(n, 'model', 'models')} with a TB code. Shipped direct from the factory. Price on request.`.trim(),
  },

  building: {
    aria: 'Section of a building with a ground floor, seven upper floors and a roof. Each group of floors shows one area: balconies and stairs at the bottom, then kitchens, bathrooms and walk-in closets at the top.',
    ground: 'GF',
    floor: (n: number) => `L${n}`,
    roof: 'RF',
    decimal: '.',
  },
};
