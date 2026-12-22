# Diseño de las páginas (rebranding v2)

Documento de la sesión de Diseño. Dice qué lugares tiene la portada, qué pregunta responde cada uno, cuánto texto entra y qué imagen lleva. **No define copy**: el copy aprobado vive en `docs/textos-portada.md` (checkout principal) y se carga en `src/i18n/es.tsx` y `en.tsx`. Lo que falta se ve en la página como `[PENDIENTE: …]` (borde punteado naranja, componente `Txt`, helper `pend()` en `src/content/pendiente.ts`).

## Grilla

- Contenedor `.wrap` (1320 px) con una o dos columnas iguales (`minmax(0,1fr)`), separación `clamp(28px,5vw,80px)`. Debajo de 900 px, una columna.
- Componente `Section` (`src/components/Section.tsx`): título a todo el ancho de la grilla (máx. 20 caracteres de ancho por línea, balanceado), bajada **alineada a la grilla**: debajo del título a todo el ancho, o con `split` en la columna derecha, en la misma fila que el título.
- Un bloque sin contenido no se monta: no hay cuadrados vacíos. Si falta texto, se ve el marcador de pendiente, nunca un hueco.
- Tonos: hero carbón, bloques 2 y 4 hueso, bloque 3 hueso-2 con franja de ruta oscura, cierre carbón. Marca, tipografías y colores no cambian (Bases v1).
- Fotos: `Foto` (`ratio` fijo, `object-fit: cover`), rótulo «Imagen ilustrativa» abajo a la derecha. Archivos en `public/fotos/`, JPG calidad 70, ≤ 700 KB el hero y ≤ 410 KB el resto.

## Lugares

| # | Bloque | Pregunta | Texto que entra | Imagen |
|---|---|---|---|---|
| 1 | Hero (`#top`) | ¿Qué hacen? | Título 1–2 líneas (aprobado), frase 1 línea, 1 botón «Agendá una reunión». Sin kicker ni categorías. | `obra-1.jpg` (torres con grúas, atardecer) a pantalla completa con sombra. Animación del edificio: P1. |
| 2 | Qué traen (`#traemos`) | ¿Qué traen? | Título 1–2 líneas. Por producto: nombre + variantes (etiquetas cortas). Tira «también traemos»: rótulo + 4 palabras. | Una foto 4:3 por producto: `baranda-balcon`, `ventana-fachada`, `mampara`. Alternadas izquierda/derecha. |
| 3 | Cómo lo hacen (`#como`) | ¿Cómo lo hacen? | Título 1–2 líneas, bajada 1–2 frases. Diagrama: 4 paradas (lugar + región) con los números de los pasos. Cuadro de dos columnas: China (5 ítems = título + 1 línea) y Argentina (3 ítems = título + 1 línea). | Diagrama sobre `logistica.jpg` recortada a franja (se ven grúas y contenedores, no el casco). Columna China: `taller-corte.jpg`. Columna Argentina: `obra-2.jpg`. |
| 4 | Por qué confiar (`#confianza`) | ¿Por qué confiar? | Título, bajada de respaldo (columna derecha), línea del grupo con `EtgLink`. Clientes: logo + qué trajimos + año. Gráfico calidad/costo: sin cifras (P2). | Logos de Sentire y Jofranja (con enlace). Sin foto de obra de clientes hasta que las pasen. |
| 5 | Agendá una reunión (`#reunion`) | ¿Cómo sigo? | Título, bajada 1 frase, formulario existente con su botón «Agendá una reunión». | Ninguna. |

Reglas: un solo llamado (reunión: hero, botón del menú y cierre). Sin índice lateral de capítulos. Sin FAQ en la portada (tenía «un solo contacto»; se saca también del esquema FAQPage y de `llms.txt`).

## Qué quedó hecho en esta tanda (P0 + parte de P1)

- P0: grilla, `Section`/`Foto`/`Txt`, portada en los 5 bloques, secciones viejas fuera (Hero, About, Origin, Responsible, BuildingShowcase, Clients, Faq, HeroBackground).
- P1: bloque 3 completo (ruta + dos columnas), fotos de producto en el bloque 2.
- Falta P1: hero con animación selectiva del edificio. P2: gráfico calidad/costo y edificio más realista.
- Limpieza de afirmaciones que ya no van: Miami sale del pie, de `llms.txt` y del esquema (oficinas: Hong Kong y Buenos Aires).

## Textos pendientes (pedido a Negocio, con medidas)

Español: título del bloque 2 (1–2 líneas); rótulo de «también traemos» (≤ 4 palabras); bajada del bloque 3 (1–2 frases); columna Argentina (3 ítems, título ≤ 4 palabras + 1 línea; ver «Valor agregado» en textos-portada); rótulo de la fila de clientes (≤ 4 palabras); bajada del cierre (1 frase). Revisar y aprobar los nombres de parada del diagrama («Fábrica», «Shenzhen», «En tránsito», «Tu obra · AMBA») y las variantes de producto (tomadas de `negocio.md`, no de `textos-portada.md`).
Inglés: casi todo (hero, bloques 2 a 5). Solo quedan sin marcador los nombres de producto y la lista de «también traemos» (Railings, Windows, Shower enclosures; Doors, Flooring, Kitchens, Bathrooms).
Metadatos: `meta.homeTitle/homeDesc`, `hero.kicker/cats` (usados en OG y datos estructurados) y `llms.txt` todavía hablan de pisos, puertas, cocinas y baños: son copy de Negocio.
Conflicto de datos: `CLAUDE.md` y `llms.txt` dicen «computación desde 2001»; `textos-portada.md` aprobado dice «importa desde China desde 2004». La portada usa 2004. Confirmar cuál vale.

## Fotos: dos avisos

- `logistica-nathan-cima`: en el casco se lee «Maersk» (nombre de un tercero). Se recorta a la franja de grúas y contenedores; conviene que el usuario confirme que alcanza.
- `mampara-puscas-adryan`: es un render de baño (CGI), no una foto. Va con el rótulo «Imagen ilustrativa»; si se prefiere solo foto real, reemplazar.

## Pregunta del usuario: ¿se puede animar con IA la foto del instalador de espaldas (Pexels 5691544)?

Sí se puede, pero no lo recomiendo como primer paso. Opciones:

1. **Sin IA, movimiento suave (recomendada):** la foto fija con un paneo lento y parallax leve (GSAP, ya está en el sitio). Costo cero, 0 KB extra, sin riesgo de artefactos, respeta «reducir movimiento».
2. **Parallax 2.5D con mapa de profundidad:** se genera un mapa de profundidad de la foto y se anima la cámara en un `<canvas>`. Se ve como video corto, pesa poco (foto + mapa ≈ 300–500 KB), sin inventar movimientos de la persona. Costo: media jornada de trabajo.
3. **Imagen a video con IA (Runway, Kling, Luma, Veo u otros):** un clip de 4–6 s en bucle. Costo: unos pocos dólares por clip (verificar el precio vigente; es un gasto fuera de la computadora y lo aprueba el usuario). Peso: MP4/WebM 720p ≈ 1–2 MB, silenciado, con `poster`, sin autoplay si hay ahorro de datos o «reducir movimiento».
4. **Video de stock real (Pexels/Pixabay):** más creíble que uno generado; hay que buscarlo y bajarlo con permiso (fuente, nombre, tamaño).

Riesgos de la opción 3:
- **Licencia:** Pexels permite modificar, pero las herramientas de IA tienen sus propios términos sobre lo que se sube y lo que se genera; se revisan antes. Una persona reconocible sin autorización escrita puede reclamar su imagen (de espaldas reduce el riesgo, no lo elimina).
- **Realismo:** manos, herramientas y vidrio son lo que más falla en estos modelos; un clip con defectos baja la confianza en una página que vende «control». 
- **Mensaje:** una foto de instalador sugiere equipo propio de instalación y eso no se afirma («si la sumás, nos hacemos cargo»). Va solo como «Imagen ilustrativa» y en un lugar donde se hable de instalación opcional.
- **Peso y accesibilidad:** el video es lo más pesado de la página; solo un clip, cargado al entrar en pantalla.

Recomendación: empezar por la opción 1 o 2 y decidir la 3 solo si el usuario quiere gastar. No se bajó nada de Pexels 5691544.

## Actualización (18/12/2026, tarde)

- Los textos de los bloques 2 a 5 de Negocio (ES y EN) están cargados como **propuesta**: se ven con fondo gris y borde punteado (`prop()` en `src/content/pendiente.ts`). Cuando el usuario apruebe un bloque y Negocio avise, se saca `prop(...)` y queda el texto plano.
- Bloque 3: el diagrama muestra los 7 pasos (propuesta) sobre la foto del puerto; la columna China usa el recorrido aprobado («Nuestro equipo está en China.», 5 ítems); la columna Argentina queda con marcadores `[PENDIENTE … (sin confirmar)]`: no se publica ningún texto hasta que el usuario confirme los hechos de ingeniería en Argentina. El inglés del recorrido de China sigue pendiente (no hay versión).
- Bloque 4: gráfico calidad/costo hecho (SVG, sin cifras ni comparaciones: solo una zona «más calidad, menos costo» y un punto).
- Bloque 5: se muestra la opción A del título («Contanos tu obra.»); la B («Hablemos de tu obra.») queda a elección del usuario.
- Bloque 2: las variantes en etiquetas salieron; cada producto lleva la descripción propuesta.
- Faltan (no se agregaron): enlace «Para saber más» (Nosotros no existe todavía) y los ítems Eurocase / Perfect Display del bloque 4.
- Inglés del hero: el título EN no se puede marcar como propuesta (se parte en líneas para OG y datos estructurados); es propuesta de Negocio.


---

# Arquitectura nueva: 4 páginas + catálogo (decisión del usuario, 18/12/2026)

| Página | Ruta ES / EN | Qué es |
|---|---|---|
| Inicio | `/` · `/en/` | El pantallazo: los 5 bloques, resumidos e ilustrados. Cada tema termina con «Para saber más» hacia su página de detalle (una vez por tema). |
| Nosotros | `/nosotros/` · `/en/about/` | Quiénes somos, con detalle: trayectoria 2004 → 2026, el grupo, equipo, oficinas. |
| Qué hacemos | `/que-hacemos/` · `/en/what-we-do/` | Las etapas del proceso con detalle: China, Shenzhen, envío, entrega, instalación opcional, ingeniería y seguimiento. |
| Proyectos | `/proyectos/` · `/en/projects/` | Qué hicimos en cada proyecto, con más imágenes. |
| Catálogo | `/catalogo/` | Sin cambios; segundo plano. |

Navegación: Nosotros · Qué hacemos · Proyectos · Catálogo + botón «Agendá una reunión» (en páginas interiores lleva al cierre de la portada, `/#reunion`). El pie repite las páginas. Cada página interior termina con el mismo bloque de reunión (formulario).

Reglas comunes de las páginas interiores: arrancan con un hero corto (título 1–2 líneas, bajada 1–2 frases, una foto); todo bloque tiene una pregunta; un bloque sin contenido no existe; fotos solo de `fotos-ilustrativas/` con el rótulo «Imagen ilustrativa», y las de obra de clientes con rótulo «Foto pendiente» hasta que lleguen.

## Nosotros

| # | Bloque | Pregunta | Medidas | Imagen |
|---|---|---|---|---|
| 1 | Hero | ¿Quiénes son? | Título 1–2 líneas, bajada 1–2 frases | `obra-2.jpg` (grúas) |
| 2 | Trayectoria | ¿De dónde vienen? | Línea de tiempo 2004 → 2026 con 3 a 5 hitos: año + título (≤ 4 palabras) + 1 línea | Ninguna |
| 3 | El grupo | ¿Quién los respalda? | Título + 3 ítems (Eurotechnologie Group, Eurocase, Perfect Display): nombre + 1–2 líneas, con enlace | Ninguna (logos si los hay) |
| 4 | Equipo | ¿Quién está detrás? | 3 personas grandes (Axel Saintnom, Olivier Saint Nom, Facundo Llamedo) y 2 chicas (David, Jerry): nombre + cargo (≤ 4 palabras) + 1 línea. Los cinco con foto; avatares con iniciales hasta que lleguen | Fotos de retrato (pendientes) |
| 5 | Oficinas | ¿Dónde están? | Mapa Hong Kong ↔ Buenos Aires (Shenzhen como zona de fábricas); 2 oficinas: ciudad + rol + 1 línea | Mapa (SVG) |
| 6 | Reunión | ¿Cómo sigo? | Formulario existente | — |

## Qué hacemos

| # | Bloque | Pregunta | Medidas | Imagen |
|---|---|---|---|---|
| 1 | Hero | ¿Qué hacen exactamente? | Título 1–2 líneas, bajada 1–2 frases | `logistica.jpg` |
| 2 | Mapa del recorrido | ¿Por dónde pasa mi pedido? | Mapa a todo el ancho: Hong Kong, Shenzhen, Buenos Aires; rótulo = ciudad + rol corto | Mapa (SVG) |
| 3 | Las etapas | ¿Qué pasa en cada paso? | 7 etapas (reunión, propuesta, muestras, validación en Shenzhen, envío, entrega, instalación): número + título (≤ 4 palabras) + 2–3 líneas (≤ 40 palabras) | Una foto por etapa donde haya: `taller-corte`, `taller-marco`, `taller-muestra`, `logistica`, `obra-2` |
| 4 | China y Argentina | ¿Quién se ocupa de qué? | Dos columnas, 3 ítems cada una (título ≤ 4 palabras + 1 línea). Argentina no se publica hasta confirmar | Una foto por columna |
| 5 | Instalación opcional | ¿Y si quiero instalación? | Título 1 línea + 2–3 frases; sin «nuestro equipo de instaladores» | `ventana-fachada` o `baranda-escalera` |
| 6 | Reunión | ¿Cómo sigo? | Formulario | — |

## Proyectos

| # | Bloque | Pregunta | Medidas | Imagen |
|---|---|---|---|---|
| 1 | Hero | ¿Qué hicieron? | Título 1–2 líneas, bajada 1–2 frases | `fachada-declan-sun` o foto de obra |
| 2 | Un proyecto por ficha | ¿Qué hicieron en cada uno? | Por proyecto (Sentire, Jofranja): logo + qué trajimos + año + 2–3 frases (≤ 45 palabras) + enlace; sin barrio ni testimonios | 3–4 fotos reales de la obra de cada cliente (pendientes: se piden a Sentire y a Jofranja) |
| 3 | Reunión | ¿Cómo sigo? | Formulario | — |

Fotos para Proyectos: no propongo fotos libres como si fueran de la obra de un cliente (CLAUDE.md lo prohíbe). Se piden las del cliente; mientras tanto la ficha muestra marcadores «Foto pendiente» con el tamaño final.

## Pedido de textos a Negocio (con medidas)

Nosotros: título + bajada del hero; 3–5 hitos de trayectoria (año, título ≤ 4 palabras, 1 línea); 3 ítems del grupo (usar los aprobados); cargo (≤ 4 palabras) y 1 línea por cada una de las 5 personas; texto de las 2 oficinas (ciudad + rol + 1 línea).
Qué hacemos: título + bajada del hero; rótulos del mapa (rol de cada ciudad, ≤ 4 palabras); 7 etapas (título ≤ 4 palabras + hasta 40 palabras cada una); columnas China / Argentina (3 ítems); bloque de instalación opcional (título + 2–3 frases).
Proyectos: título + bajada del hero; por proyecto, 2–3 frases (≤ 45 palabras) con lo que trajimos y lo que se hizo.
Inicio: «Para saber más» hacia cada página (hoy propuesta derivada de la regla).
Todo en ES y EN.

## Estado de la tanda 3 (18/12/2026)

- Portada pulida: mapa del rediseño (Shenzhen → Buenos Aires, trazo de 1 px sobre carbón) en el bloque 3; esquema calidad/costo de dos curvas que se cruzan (rescatado de `rediseno`, sin los textos «de intermediarios a directo» ni «esquema conceptual», que no están en la propuesta de Negocio); filos y alturas parejas en «Qué traen»; pasos en una fila; «Para saber más» por tema (propuesta). No se trajo la animación «Conexión» de íconos que viajan por el hilo (más cerca del diseño sintético).
- Páginas nuevas construidas con marcadores: `/nosotros/`, `/que-hacemos/`, `/proyectos/` (y `/en/…`). Menú y pie con las 4 páginas; el botón «Agendá una reunión» apunta al cierre de la página (o al de la portada desde el catálogo y la cotización).
- Foto pendiente en Proyectos: 4 marcadores por cliente. Foto pendiente en Equipo: avatares con iniciales.
- Sin tocar el catálogo (solo cambia el menú y el botón del encabezado, que son compartidos).

## Foto de logística de Unsplash (decisión del usuario, 18/12/2026)

`public/fotos/logistica-puerto.jpg`: terminal de contenedores vista desde arriba, de Ali Mkumbwa (Unsplash License, https://unsplash.com/). Recortada a la parte izquierda de la foto, donde no se lee ningún nombre de naviera. Va en la etapa «Envío directo» de Qué hacemos, siempre con «Imagen ilustrativa» y sin texto que sugiera relación con ninguna naviera. El logo de Jofranja queda en el PNG de `public/clientes/jofranja.png` (su web no tiene SVG).

---

# Correcciones del usuario (18/12/2026, tarde): lo que vale hoy

Esta sección reemplaza a las tablas de bloques de arriba donde haya diferencia.

## Cabeceras y edificio
- La foto de fondo con título grande es solo de Inicio (foto `obra-1`). Nosotros, Qué hacemos y Proyectos llevan una cabecera sobria: título, filo naranja y, si hay, una bajada corta (`PageHero`).
- El edificio animado ya no está en el hero ni en ninguna página. Los componentes quedan en `src/components/edificio/` (`HeroEdificio`, `Edificio`, `geometria`) sin usarse, a la espera de que el usuario diga dónde va.

## Modo de revisión
- Por defecto el sitio se ve limpio: los textos «propuesta» se ven como texto normal y lo «pendiente» no se ve (tampoco el bloque que quedaría vacío).
- `?revision=1` en cualquier URL muestra las marcas (propuesta: subrayado punteado; pendiente: etiqueta); queda guardado en el navegador. `?revision=0` lo apaga. Código: `RevisionMode.tsx` y el final de `home.css`.
- «Foto pendiente» (retratos del equipo y obras de Proyectos) se ve solo con `?revision=1`. Sin fotos, la ficha de Proyectos va a todo el ancho, con el logo a la izquierda y el texto a la derecha.

## Qué texto es qué (ES; el inglés es propuesta salvo los nombres propios)
- **Aprobado (texto plano):** hero de Inicio (título, frase, botón) y título del cierre «Hablemos de tu obra.»; respaldo de Inicio («De la tecnología a la obra.» y su bajada); línea del grupo con `EtgLink`; clientes Sentire y Jofranja (qué trajimos y 2026–2027); roles de oficinas y rótulos del mapa; Eurocase y Perfect Display (Nosotros); frases de etapas «Fábrica y muestras», «Validación en Shenzhen», «Entrega en obra» (primera frase) e «Instalación» (primera frase).
- **Propuesta de Negocio (se ve normal, marcada solo en revisión):** títulos de bloque de Inicio («Lo que traemos.», «Del pedido a tu obra.», etc.), descripciones de producto, bajadas, los 7 títulos de etapa, «Para saber más» ×3, «También traemos» y su línea, el esquema calidad/costo, textos de Nosotros (título, equipo, cargos «Director y fundador» y «Fundador», oficinas), etapas Reunión, Cotización, Envío por mar y la frase de especialistas en el AMBA, los tres ítems de Argentina, y las fichas de Sentire y Jofranja.
- **Pendiente (no se ve):** apellido de Olivier, qué hacen Olivier, Facundo y Jerry, cargo de Jerry y línea de Jerry; el inglés del recorrido de China (hoy propuesta) y varios títulos en inglés.

## Imágenes: una por lugar, sin repetir
Las 14 fotos aprobadas se usan una sola vez en todo el sitio (verificado leyendo el HTML de las 8 páginas):
- Inicio (7): hero `obra-1`; Lo que traemos `baranda-balcon`, `ventana-fachada`, `mampara`; También traemos `ambiente-blanco` (puertas y pisos en una sola foto), `bacha-grifo`, `bacha-bano`.
- Qué hacemos (7): `obra-2`, `taller-corte`, `taller-muestra`, `taller-marco`, `logistica-puerto`, `logistica`, `baranda-escalera` (una por etapa).
- Nosotros y Proyectos: sin fotos de stock; faltan los 5 retratos del equipo y las fotos de obra de Sentire y Jofranja (pendientes del usuario).
- Los logos de Sentire y Jofranja aparecen en Inicio y en Proyectos (son identidad de cliente, no fotos; se pueden sacar de Inicio si el usuario lo prefiere).
- No usadas: las cocinas «Premier» y de frascos (marcas visibles).

## Bloques sacados por duplicar a Inicio
- **Nosotros:** la línea de tiempo (2004 / 2026 / primeros proyectos repetía el respaldo de Inicio y Proyectos), la bajada de la cabecera, el ítem «Eurotechnologie Group» del grupo (ya está en Inicio) y el mapa de oficinas (el mapa vive en Inicio).
- **Qué hacemos:** el mapa y la columna «Nuestro equipo está en China» (repetían Inicio y las etapas 3 a 5), el bloque «La instalación es opcional» (es la etapa 7) y la frase del excedente en la etapa 6 (queda en Argentina). Queda: las 7 etapas con su detalle y el bloque «En la Argentina».
- **Inicio:** se sacaron las columnas China y Argentina del bloque 3 (pasaron a Qué hacemos); queda el mapa, los 7 pasos como títulos y el «Para saber más».
- **Proyectos:** sin cambios de bloques; las fichas repiten el «qué trajimos» de Inicio y suman el texto de cada obra, que depende de datos del usuario.

## Tanda del 18/12/2026, noche (pedidos del usuario vía Orquestador)
- Inicio · bloque 2: el edificio resalta barandas, ventanas y mamparas junto a sus fotos; debajo, el carrusel «Del catálogo» del sitio publicado, solo vidrio y aluminio (TB-TK-BV02, TB-JY-LC06, TB-TK-MP02, TB-JY-LA03, TB-TK-FV02); «También traemos» queda en una línea de texto, sin fotos.
- Inicio · bloque 3: el recorrido fijado «De la fábrica a tu obra» del sitio publicado, con las 7 etapas de Negocio (3a-bis) e íconos nuevos; debajo, el cuadro China / Argentina. Sin el mapa y sin el tramo «Llegamos a tu obra» (repetía la etapa 7).
- Cierre (todas las páginas): la fachada en líneas con el hilo naranja hacia el botón (rama rediseno), «Hablemos de tu obra.», «Agendá una reunión» y «Ver catálogo»; debajo, el formulario sin título repetido.
- Qué hacemos: la animación de construcción del tramo «Lo que ofrecemos» de rediseno (localhost:3120), con las etapas de Negocio; el edificio termina con detalle (luz en las caras, vidrio con reflejo, parantes y pasamanos).
- Fotos sin usar por ahora: `ambiente-blanco`, `bacha-grifo`, `bacha-bano` (fuera del foco vidrio y aluminio) y `taller-marco`.

## Video del hero (18/12/2026)

- Archivo: `public/video/hero-obra.mp4` (1920×1080, 14 s, sin audio, H.264 con faststart, 4,5 MB) y su póster `public/video/hero-obra-poster.jpg` (primer cuadro, 350 KB).
- Fuente: Pexels, «Aerial view of city construction site at dusk», https://www.pexels.com/video/aerial-view-of-city-construction-site-at-dusk-29014087/ (licencia Pexels: uso comercial sin atribución). Elegido y aprobado por el usuario. El original 4K quedó fuera del repo.
- Versión mobile (18/12/2026, revisión mobile): `public/video/hero-obra-m.mp4` (720×1280, recorte 9:16 del centro del mismo tramo: segundos 16,0 a 30,0 del original 4K; H.264 High CRF 30, sin audio, faststart, 1,7 MB) y `hero-obra-m-poster.jpg` (141 KB). Se usan en teléfonos en vertical (`max-width: 700px` y `orientation: portrait`); en el resto, el de 1080p.
- Cómo se muestra: el póster va siempre como imagen de fondo (`<picture>`: el vertical en teléfonos); el video se monta encima, invisible, y aparece recién cuando reproduce (si el modo bajo consumo de iOS o el navegador bloquean el autoplay, queda el póster, sin botón de play). Sin video con «reducir movimiento», con ahorro de datos (`navigator.connection.saveData`) o en red 2G. Se pausa fuera de pantalla. El último cuadro no empalma con el primero (el dron sube), así que al final de cada vuelta el video se funde 0,6 s con el póster (que es el primer cuadro) y recién ahí vuelve a empezar.
- La foto que tenía el hero (`obra-1.jpg`) pasó a la etapa 01 Reunión de Qué hacemos; no se repite en otro lugar.

## Foto de «Por qué nació TECNO.BUILD» (Nosotros, 18/12/2026)

- `public/fotos/taller-perfil.jpg` (1000×1500, 200 KB): operario taladrando un perfil de aluminio. Fuente: Pexels 9729572 (Francesca Cinel), https://www.pexels.com/photo/9729572/, de las aprobadas en `fotos-ilustrativas/` (fuera del repo). La marca de la prensa naranja está fuera de foco y no se lee. No se usa en otro lugar del sitio.
- Fotos aprobadas que siguen libres: `escalera-sebastian-schuster-unsplash` (baranda de escalera) y las de cocinas y bachas (fuera del foco vidrio y aluminio).
