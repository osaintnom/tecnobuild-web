// Textos del sitio en español (rioplatense, con vos). Fuente de verdad del copy: ver CLAUDE.md.
// en.tsx tiene que tener exactamente las mismas claves (lo controla el tipo Dict).
import { EtgLink, PdLink } from '@/components/EtgLink';
import { Marca } from '@/components/Marca';
import { Prop, Txt } from '@/components/Txt';
import { pend, prop } from '@/content/pendiente';
import type { PasoId, RecId } from '@/content/pasos';

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Foto de obra de un cliente (Proyectos): archivo en public/, tamaño real y descripción. */
export type Foto = { src: string; w: number; h: number; alt: string };

export const es = {
  meta: {
    pageTitles: { about: 'Nosotros · TECNO.BUILD', what: 'Qué hacemos · TECNO.BUILD', projects: 'Proyectos · TECNO.BUILD' },
    homeTitle: 'Importación de terminaciones de obra en Argentina · TECNO.BUILD',
    homeDesc: 'Importamos directo de fábrica terminaciones para desarrolladoras y constructoras: pisos y revestimientos, puertas, cocinas y baños. Instalación opcional en el AMBA.',
    catalogTitle: 'Catálogo: ventanas, barandas, mamparas, bachas y herrajes · TECNO.BUILD',
    catalogDesc: 'Ventanas, barandas y mamparas, y también bachas, grifería y herrajes de cocina y vestidor, importados directo de fábrica. Configurá cada modelo y pedí tu cotización.',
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
    // Botón flotante de WhatsApp (mismos textos que la rama rediseno)
    whatsapp: 'WhatsApp',
    whatsappAria: 'Escribinos por WhatsApp (se abre en otra pestaña)',
    whatsappMsg: 'Hola, quiero consultar por terminaciones de obra.',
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
    buildingAria: 'Edificio de planta baja, seis pisos con balcón y azotea. Se resaltan las ventanas, los balcones de vidrio y las barandas.',
    heroAlt: 'Torres en construcción con grúas, al atardecer',
    // 2 · ¿Qué traen? (propuesta de Negocio, 18/12/2026)
    products: {
      // Título y bajada A aprobados por el usuario (18/12/2026, docs/textos-portada.md «Bloque 2 · versión fundida»)
      title: 'Lo que traemos, revisado contra tu plano.',
      lead: 'Las traemos directo de fábrica: probamos muestras y revisamos las medidas contra tu plano antes de enviarlas.',
      items: [
        { id: 'barandas', name: 'Barandas', desc: prop('Para exterior, balcón y escalera, de hierro o aluminio.'), alt: 'Baranda de vidrio en un balcón' },
        { id: 'ventanas', name: prop('Ventanas y cerramientos'), desc: prop('De PVC o aluminio, con vidrio simple o doble (DVH) y, si querés, rotura de puente térmico, que corta el paso del frío y del calor por el perfil.'), alt: 'Fachada de edificio con ventanas' },
        { id: 'mamparas', name: prop('Mamparas de baño'), desc: prop('De vidrio simple, con detalles de aluminio o PVC.'), alt: 'Mampara de vidrio en un baño' },
      ],
      alsoK: prop('También traemos'),
      also: [
        { name: 'Puertas y pisos', photo: '/fotos/ambiente-blanco.jpg', pos: '55% 70%', zoom: 1.5, alt: 'Puerta blanca y piso de madera clara en un ambiente luminoso' },
        { name: 'Cocinas', photo: '/fotos/bacha-grifo.jpg', pos: 'center 40%', zoom: 1, alt: 'Grifería y bacha negras sobre una mesada de mármol' },
        { name: 'Baños', photo: '/fotos/bacha-bano.jpg', pos: 'center 55%', zoom: 1, alt: 'Bacha de baño negra con grifería de bronce' },
      ],
      // Lista abierta (decisión del usuario, 18/12/2026): se suma la línea propuesta por Negocio.
      alsoMore: prop('Si necesitás otra terminación, también la traemos.'),
    },
    // 3 · ¿Cómo lo hacen? Los 7 pasos y la bajada son propuesta; el recorrido de China está aprobado (18/12/2026).
    how: {
      title: prop('Del pedido a tu obra.'),
      lead: prop('Seguimos tu pedido en China y en la Argentina.'),
      routeAria: 'Los pasos del pedido, de la reunión a la instalación',
      steps: [
        prop('Reunión'), prop('Fábrica y muestras'), prop('Cotización'), prop('Validación en Shenzhen'),
        prop('Envío por mar'), prop('Entrega y operación'), prop('Instalación, si la sumás'),
      ],
      // Título común de las dos columnas: aprobado por el usuario (18/12/2026). Subtítulos y sus líneas: propuesta de Negocio (3b-bis)
      duoTitle: 'Un equipo en China y en la Argentina.',
      chinaK: prop('En China'),
      chinaLead: prop('Trabajamos con la fábrica y validamos antes de enviar.'),
      china: [
        { title: 'Contacto directo.', body: 'Nuestro equipo habla con la fábrica y está ahí, al servicio de tu pedido.' },
        { title: 'Visita y muestras.', body: 'Viajamos, analizamos y traemos muestras antes de decidir.' },
        { title: 'Validación en Shenzhen.', body: <>Con tu pedido en firme, lo revisamos en Shenzhen, junto a <PdLink />.</> },
        { title: 'Control contra el plano.', body: 'Verificamos materiales y embalaje, y volvemos a medir.' },
        { title: 'Envío.', body: 'Recién cuando está en condiciones, sale hacia tu obra.' },
      ],
      argK: prop('En Argentina'),
      argLead: prop('Nos ocupamos de la importación, el despacho y el respaldo en obra.'),
      // No usar «ingeniería de instalación», «seguimiento de obra» ni «presentes durante la obra» (el usuario no los dijo). Sin plazos.
      arg: [
        { title: prop('Equipo local.'), body: prop('Gente operativa y administrativa para los procesos en la Argentina.') },
        { title: prop('Importación y despacho.'), body: prop('Nos ocupamos de la importación y el despacho de tu pedido.') },
        { title: prop('Respaldo durante la obra.'), body: prop('Traemos un pequeño excedente para problemas chicos, y gestionamos reparaciones y pedidos si algo falla o se rompe.') },
      ],
      photoChina: 'Corte de un perfil de ventana en un taller',
      photoArg: 'Puerto de contenedores con grúas',
      map: { aria: 'Mapa: de Shenzhen a Buenos Aires, el recorrido de tu pedido', listAria: 'Lugares del recorrido', roles: { 'Hong Kong': 'Búsqueda de fábricas', Shenzhen: 'Validación con Perfect Display', 'Buenos Aires': 'Venta e instalación · AMBA' } },
      photoRoute: 'Puerto de contenedores con grúas',
    },
    // Bloque 3 · recorrido fijado (docs/textos-portada.md, 3a-bis). Todo propuesta; el lugar de reunión y cotización, sin confirmar.
    route: {
      title: 'De la fábrica a tu obra.',
      lead: prop('Cada pedido hace este recorrido. Lo seguimos etapa por etapa y te mantenemos al tanto.'),
      // Rótulos y frase de la animación fábrica → obra (FabricaObra.tsx), propuesta de Negocio (docs/textos-portada.md)
      from: prop('Fábrica · China'),
      to: prop('Tu obra · AMBA'),
      flow: prop('Paneles de vidrio, perfiles y barandas, directo de la fábrica a tu obra.'),
      signK: prop('Seguimiento'),
      sign: prop('Sabés siempre dónde está tu material.'),
      notice: prop('Seguimiento'),
      stops: [
        { place: pend('lugar (sin confirmar)'), coord: '', title: prop('Reunión.'), body: prop('Nos contás qué necesitás para tu obra.'), estado: prop('Reunión hecha') },
        { place: 'Hong Kong', coord: 'China', title: prop('Fábrica y muestras.'), body: prop('Buscamos la fábrica, la visitamos y probamos muestras antes de decidir.'), estado: prop('Muestras aprobadas') },
        { place: pend('lugar (sin confirmar)'), coord: '', title: prop('Cotización.'), body: prop('Con la fábrica elegida y las muestras probadas, te pasamos la cotización.'), estado: prop('Cotización enviada') },
        { place: 'Shenzhen', coord: 'China', title: prop('Validación.'), body: <Prop>Con tu pedido en firme, lo revisamos junto a <PdLink />.</Prop>, estado: prop('Validado') },
        { place: 'En tránsito', coord: 'Mar', title: prop('Envío por mar.'), body: prop('Sale recién cuando está en condiciones. Seguimos el envío durante todo el viaje.'), estado: prop('En tránsito') },
        { place: 'Buenos Aires', coord: '', title: prop('Despacho y entrega.'), body: prop('Nos ocupamos de la importación y el despacho, y lo llevamos hasta tu obra.'), estado: prop('Despachado') },
        { place: 'Tu obra', coord: 'AMBA', title: prop('Instalación, si la sumás.'), body: prop('Nos hacemos cargo de la instalación.'), estado: prop('Opcional') },
      ],
    },
    // 4 · ¿Por qué confiar?
    trust: {
      title: 'De la tecnología a la obra.',
      // Hecho corregido por el usuario (18/12/2026): el grupo EXPORTA desde China a Latinoamérica. Redacción de Negocio, propuesta
      lead: <Prop>Después de más de 20 años exportando desde China a Latinoamérica, en 2026 abrimos una nueva rama: <Marca />, con terminaciones de obra.</Prop>,
      group: <>Parte de <EtgLink />. <Prop>Un grupo que exporta desde China a Latinoamérica desde 2004.</Prop></>,
      clientsK: prop('Ya trabajamos con'),
      clients: [
        { name: 'Sentire', url: 'https://sentire.com.ar/', logo: '/clientes/sentire.svg', w: 284, h: 103, what: 'Barandas y puertas', year: '2026–2027' },
        { name: 'Jofranja', url: 'http://jofranja.com.ar/', logo: '/clientes/jofranja.png', w: 446, h: 128, what: 'Barandas y ventanas', year: '2026–2027' },
      ],
      chart: { legend: prop('Buscamos la mejor calidad al menor costo posible.'), x: prop('Costo'), y: prop('Calidad'), // Ejes (propuesta de Negocio, docs/textos-portada.md bloque 4): sin cifras ni unidades
        xFrom: prop('Con intermediarios'), xTo: prop('Directo de fábrica'), yLess: prop('Menos'), yMore: prop('Más'), aria: 'Esquema sin cifras: buscamos el punto de más calidad con menos costo.' },
    },
    // 5 · Agendá una reunión
    meeting: {
      title: 'Hablemos de tu obra.',
      lead: prop('Agendá una reunión y vemos qué necesitás.'),
      send: 'Agendá una reunión',
      // Botón de cierre de cada bloque (propuesta de Negocio, docs/textos-paginas.md «Textos de botón por bloque»): todos llevan
      // a la reunión. «Agendá una reunión» (send) queda en el menú, el hero, el cierre final de Inicio y el envío del formulario.
      cta: {
        products: prop('Contanos qué necesitás'),
        how: prop('Empecemos tu pedido'),
        trust: prop('Conversemos tu proyecto'),
        about: prop('Hablá con nosotros'),
        what: prop('Planifiquemos tu obra'),
        projects: prop('Sumá tu obra'),
      },
    },
  },

  // Páginas interiores (Nosotros, Qué hacemos, Proyectos). Diseño y medidas: docs/diseno-paginas.md. Textos: docs/textos-paginas.md
  // ([A] aprobado = texto plano; [P] propuesta = prop(); [?] sin confirmar = pend()).
  pages: {
    pendingPhoto: 'Foto pendiente',
    about: {
      heroTitle: prop('Quiénes somos.'),
      heroLead: prop('Las personas y las oficinas detrás de cada pedido.'),
      heroAlt: 'Grúas de una obra al atardecer',
      // Trayectoria (docs/textos-paginas.md, rehecha el 18/12/2026): 2004 → Eurocase → T-GO → 2026 (Tabi salió por decisión del usuario). Los hitos del medio
      // van sin año, solo en orden, con lugar para su logo (`logo`: ruta en public/, vacío mientras no haya) y el nombre en texto.
      timelineTitle: prop('Cómo llegamos hasta acá.'),
      timelineLead: prop('Más de 20 años exportando desde China a Latinoamérica, antes de llegar a la obra.'),
      timeline: [
        { year: '2004', name: '', url: '', logo: '', title: prop('Empezamos a exportar.'), body: <Prop><EtgLink /> empieza a exportar desde China a Latinoamérica.</Prop> },
        { year: '', name: 'Eurocase', url: '', logo: '', title: '', body: prop('Empresa de tecnología, líder en notebooks y tablets.') },
        { year: '', name: 'T-GO', url: 'https://t-go.com.ar', logo: '/grupo/t-go.png', title: '', body: prop('Productos varios, también del grupo.') }, // pertenencia al grupo confirmada por el usuario (18/12)
        { year: '2026', name: '', url: '', logo: '', title: prop('Nace TECNO.BUILD.'), body: 'Abrimos una nueva rama, con terminaciones de obra.' },
      ],
      // Lugar reservado para cifras (cuánto se vendió e importó): sin confirmar, no se publica (solo se ve con ?revision=1)
      timelineFigures: pend('cifras: cuánto se vendió e importó (sin confirmar)'),
      // Por qué nació TECNO.BUILD (docs/textos-paginas.md, propuesta de Negocio). La oportunidad: variante B, sin cifra, hasta que
      // el usuario elija (la A lleva un porcentaje que necesita fuente)
      whyTitle: prop('Por qué nació TECNO.BUILD.'),
      why: [
        { title: prop('La oportunidad.'), body: prop('China avanzó en calidad, estética y simplicidad en las terminaciones. Hoy ofrece una mejor relación entre calidad y costo para elevar el nivel de un proyecto inmobiliario.') },
        { title: prop('La duda.'), body: prop('Importar desde China genera dudas cuando no se sabe dónde ni cómo buscar. Nosotros sí sabemos.') },
        { title: prop('Cómo lo resolvemos.'), body: prop('Buscamos la fábrica, validamos el producto y seguimos cada pedido hasta tu obra. Ponemos lo que sabemos a tu servicio.') },
      ],
      whyAlt: 'Operario taladrando un perfil de aluminio en un taller',
      teamTitle: prop('El equipo'),
      teamLead: prop('Las personas detrás de cada pedido.'),
      team: [
        { name: 'Axel Saint-Nom', label: 'Axel Saint-Nom', initials: 'AS', big: true, lado: 'ba' as const, role: prop('Director y fundador'), body: <Prop>Dirige <Marca />.</Prop> },
        { name: 'Olivier Saint-Nom', label: 'Olivier Saint-Nom', initials: 'OS', big: true, lado: 'ba' as const, role: prop('Fundador'), body: pend('qué hace (sin confirmar)') },
        { name: 'Facundo Llamedo', label: 'Facundo Llamedo', initials: 'FL', big: true, lado: 'ba' as const, role: prop('Fundador'), body: pend('qué hace (sin confirmar)') },
        { name: 'David', label: 'David', initials: 'D', big: false, lado: 'china' as const, role: prop('Perfect Display'), body: prop('Nos acompaña en Shenzhen.') },
        { name: 'Jerry', label: 'Jerry', initials: 'J', big: false, lado: 'china' as const, role: prop('Equipo en Shenzhen'), body: prop('Trabaja junto a David, en Shenzhen.') },
      ],
      officesTitle: prop('Nuestras oficinas'),
      mapClose: prop('En China y en Buenos Aires, personas que se ocupan de tu pedido.'),
      mapAria: 'Mapa: oficinas en Hong Kong y Buenos Aires, y la validación en Shenzhen junto a Perfect Display',
      offices: [
        { city: 'Hong Kong', role: 'Oficina de búsqueda de fábricas', body: prop('Desde acá buscamos fábricas en China.') },
        { city: 'Buenos Aires', role: 'Venta e instalación', body: prop('Desde acá administramos y comunicamos la instalación, y coordinamos al personal.') },
      ],
    },
    what: {
      heroTitle: prop('Qué pasa en cada etapa.'),
      heroLead: prop('Y quién se ocupa de cada una.'),
      heroAlt: 'Puerto de contenedores con grúas',
      mapTitle: prop('Dónde trabajamos'),
      stagesTitle: prop('Paso a paso'),
      columnsTitle: prop('En China y en la Argentina'),
      // Títulos de las etapas: home.how.steps. Cada etapa: frase aprobada [A] plana + detalle [P] marcado.
      // Solo se muestran las etapas con texto nuevo (las que Inicio no dice); las pendientes no aparecen hasta que haya hechos.
      stages: [
        // 01, 03 y 04: textos de Negocio (docs/textos-paginas.md, Qué hacemos), propuesta. Reunión lleva la foto que dejó libre el hero
        // (ahora es un video); Validación sigue sin foto: no hay ninguna aprobada libre (ninguna se repite en el sitio)
        { body: prop('Es el punto de partida: nos contás cómo es tu obra y qué necesitás, y con eso nuestro equipo empieza a buscar la fábrica.'), photo: '/fotos/obra-1.jpg', alt: 'Torres en construcción con grúas, al atardecer' },
        { body: prop('Tenemos una oficina en Hong Kong para la búsqueda de fábricas. Visitamos fábricas de todo tipo, sobre todo de ventanas y barandas.'), photo: '/fotos/taller-muestra.jpg', alt: 'Muestra de un marco de aluminio negro' },
        // Cotización: misma línea que en Inicio (propuesta de Negocio). La foto del marco pasó acá desde Validación (no se repite ninguna)
        { body: prop('Con la fábrica y las muestras definidas, preparamos la cotización de tu pedido. Es una etapa propia, antes de confirmar la compra.'), photo: '/fotos/taller-marco.jpg', alt: 'Manos con la sección de un marco' },
        // Validación: sin texto ni foto todavía (cuando tenga texto, hace falta una foto que no esté en otro lugar del sitio)
        { body: <Prop>Con tu pedido en firme, lo revisamos en Shenzhen junto a <PdLink />: los materiales, cómo se va a enviar y las medidas contra tu plano. Recién después sale el envío.</Prop>, photo: '', alt: '' },
        { body: prop('Los pedidos viajan por vía marítima, directo de la fábrica a la Argentina.'), photo: '/fotos/logistica-puerto.jpg', alt: 'Terminal de contenedores vista desde arriba' },
        { body: prop('Desde la oficina de Buenos Aires, un equipo operativo y administrativo se ocupa de la administración, la comunicación y el manejo del personal.'), photo: '/fotos/obra-2.jpg', alt: 'Grúas de una obra al atardecer' },
        { body: prop('La hacen especialistas en el AMBA. La oficina de Buenos Aires administra y comunica el trabajo.'), photo: '/fotos/baranda-escalera.jpg', alt: 'Baranda de vidrio en una escalera' },
      ],
      installTitle: prop('La instalación es opcional.'),
      installBody: <>Si la sumás, nos hacemos cargo de la instalación. <Prop>La hacen especialistas en el AMBA.</Prop> <Txt>{pend('última frase: qué pasa si no la sumás (sin confirmar)')}</Txt></>,
      installAlt: 'Baranda de vidrio en una escalera',
    },
    projects: {
      heroTitle: prop('Proyectos.'),
      heroLead: prop('Qué hicimos en cada obra.'),
      heroAlt: 'Fachada de un edificio con ventanas',
      items: [
        { name: 'Sentire', url: 'https://sentire.com.ar/', logo: '/clientes/sentire.svg', w: 284, h: 103, what: 'Barandas y puertas', year: '2026–2027', fotos: [
          { src: '/proyectos/sentire/sentire-baranda-balcon.jpg', w: 1200, h: 1600, alt: 'Baranda de vidrio terminada en un balcón de la obra de Sentire' },
          { src: '/proyectos/sentire/sentire-ventana-cuarto.jpg', w: 1186, h: 1101, alt: 'Ventana corrediza con salida al balcón en un cuarto de la obra de Sentire' },
          { src: '/proyectos/sentire/sentire-baranda-vidrio.jpg', w: 927, h: 1597, alt: 'La baranda de vidrio vista a lo largo del balcón, en la obra de Sentire' },
          { src: '/proyectos/sentire/sentire-vidrio-en-obra.jpg', w: 900, h: 1150, alt: 'Paños de vidrio apoyados en la obra de Sentire, antes de instalarlos' },
          { src: '/proyectos/sentire/sentire-cantos-vidrio.jpg', w: 650, h: 473, alt: 'Cantos de los paños de vidrio antes de instalarlos, en la obra de Sentire' },
        ] as Foto[], body: prop('Les traemos barandas y puertas para su obra, 2026–2027. Compramos directo a la fábrica en China, validamos en Shenzhen y entregamos en obra.') },
        { name: 'Jofranja', url: 'http://jofranja.com.ar/', logo: '/clientes/jofranja.png', w: 446, h: 128, what: 'Barandas y ventanas', year: '2026–2027', fotos: [] as Foto[], body: prop('Les traemos barandas y ventanas para su obra, 2026–2027. Compramos directo a la fábrica en China, validamos en Shenzhen y entregamos en obra.') },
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
    // Sin la última oración («Tocá el edificio o usá los filtros.»): el edificio salió del catálogo (decisión del usuario, 18/12/2026)
    lead: 'Elegí cada terminación, configurala hasta el modelo exacto y sumala a tu cotización.',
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
    // Grupo y botón de un clic (propuesta de Negocio, docs/textos-paginas.md «Catálogo»)
    otherTrades: prop('Otras terminaciones'),
    add: prop('Sumar a tu selección'),
    addShort: prop('Sumar'),
    added: prop('Sumado'),
    addAria: (n: string) => `Sumar ${n} a tu selección`,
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
