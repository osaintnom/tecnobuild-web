# Diseño de la portada (rebranding v2)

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
