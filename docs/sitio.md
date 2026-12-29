# El sitio: páginas, formularios, idiomas y motion

Tres páginas. El foco es el **servicio de importación**: quiénes somos cuenta quiénes son y cómo trabajan; el catálogo es donde se elige; la cotización es donde se pide.

Elementos globales: encabezado con "Quiénes somos", "Catálogo", "Tu selección (n)" y "Cotizar" (en la página de cotización, "Cotizar" queda marcado como página actual, sin relleno; el menú mobile también lo lista); índice lateral de capítulos solo en quiénes somos (desktop); selector ES/EN.

**Botones de cotizar:** "Cotizar" del encabezado, "Pedí tu cotización" del resumen de la selección, de la franja y del cierre del recorrido, y la banda del final del catálogo llevan a `/cotizar/` (`useIrACotizar` en `src/lib/cotizar.ts`; si ya se está en esa página, baja al formulario). "Armá tu cotización" sigue llevando al catálogo.

## `/` Quiénes somos (corta)

1. **Hero** (carbón): fondo interactivo con TECNO.BUILD difuminado. Debajo de los botones, franja «Del catálogo» con 5 fotos de producto (`src/components/ProductStrip.tsx`, fotos achicadas en `public/portada/`); cada foto lleva a la página de su familia. En desktop (>900px) es un acordeón: una foto abierta con categoría y nombre, las demás angostas con la categoría en vertical; se abre la que tiene el mouse o el foco y, si nadie la toca, pasa sola cada 5 s con una línea naranja que se llena (quieta con «reducir movimiento»). La foto abierta se ve entera sobre la misma foto desenfocada, con el texto en una franja propia abajo; en desktop usa la foto del catálogo (`principal.jpg`, 1200px) y en mobile la achicada de `public/portada/`. En pantalla táctil, el primer toque abre y el segundo entra. Son fotos de producto, no obras. Copy en `marca-y-copy.md`.
2. **Quiénes somos** (carbón): texto corto; qué hacen (origen, importación, obra; en mobile, tarjetas que pasan solas; en pantallas más anchas, la línea naranja de arriba se llena sobre un paso y pasa al siguiente, solo mientras está a la vista) y dónde están: Hong Kong, Shenzhen (zona de fábricas), Miami (administración), Buenos Aires. El pie muestra los mismos cuatro lugares.
3. **De la fábrica a tu obra** (carbón, fijado y horizontal en desktop, ~220 vh; un ícono por etapa en `src/components/StageIcon.tsx` hasta tener fotos): Hong Kong (búsqueda) → Shenzhen (producción) → embarque en origen → tránsito → importación y despacho en Buenos Aires. Cada parada muestra el aviso que recibe el cliente. En mobile, lista vertical. Llegada: "Llegamos a tu obra." (entrega; instalación opcional).
4. **Todas las terminaciones. Un solo responsable.** (hueso, fijado): categorías + "Más" convergen en TECNO.BUILD. Tabla de dos columnas (varios proveedores / TECNO.BUILD, destacada); en mobile el dibujo va antes de la tabla. Los dos botones.
5. **El edificio** (hueso, fijado, ~200 vh): solo para mostrar, en 3D con CSS, sin WebGL (`src/components/Building3D.tsx`, `Building3DScenes.tsx`, `building3d.css`; mismas categorías que el corte de `src/lib/building.ts`). Se arma piso por piso al bajar, gira un poco, y cada piso aparece con sus productos marcados (el último, con glow). Luz y volumen (09/12/2026): sin contornos en los muebles; sombreado suave por cara, sombras de contacto en el piso y la pared (`Shadows` en `Building3D.tsx`; sin `filter` ni `border-radius` en esas sombras, porque Chrome deja de dibujarlas en 3D), luz de ventana desde la fachada y oclusión en los rincones. Las plantas son dos planos cruzados con un dibujo SVG (hojas largas o árbol de interior) y los productos tienen una sola sombra por pieza, no una por pata. Cada piso lleva decoración de contexto (plantas, alfombras, cuadros, revestimientos, heladera, lavarropas, bañera), siempre neutra y nunca naranja; los cuadros van hasta media altura porque más arriba los tapa la losa. Los productos son enlaces: **sin naranja en reposo** (09/12/2026); al pasar el mouse se tiñen de naranja y muestran su categoría, y llevan a `/catalogo/?cat=<categoría>#cat-results` (el catálogo lee `?cat=` y filtra). Fuera de los productos, el edificio lleva al catálogo. Sin un tramo extra para encender categorías. Se probó WebGL con Three.js (08/12/2026) y se descartó el 09/12/2026: pesado y lento; queda CSS 3D. Botón "Armá tu cotización". **En mobile (≤760px) la sección entera no se muestra** (09/12/2026).
6. **Empresas que confiaron en nosotros** (`src/sections/Clients.tsx`): una tarjeta por empresa, sin espacios vacíos, con nombre o logo, qué les trajimos y una línea nuestra. Cada una lleva su ficha `en`. Acepta una foto real de la obra (`foto` y `fotoAlt`, archivo en `public/clientes/`).
7. **Tus dudas:** las tres objeciones como desplegables, cerrados de entrada. "No los conozco": marca nueva (mediados de 2026), pero desde 2004 el grupo Eurotechnologie exporta desde China a Latinoamérica, y usa esa experiencia en la obra para simplificar la búsqueda de proveedores y la importación y bajar el costo de construir. La frase "terminaciones de excelente calidad al mejor precio" se usa solo ahí.
8. **Contacto** (carbón): formulario corto + mail y WhatsApp.

## `/catalogo/` Catálogo

- **Encabezado con destacados** (10/12/2026, estilo vitrina; `src/components/Featured.tsx`, `featured.css`, datos en `src/content/destacados.ts`, textos en `featured` de los diccionarios): el título del catálogo y el producto en un solo bloque de estudio (fondo, luz de ventana y sombra en CSS). Producto = render de fábrica sin fondo, con el vidrio translúcido (`public/catalogo/destacados/`, WebP). Rota cada 5 s con pestañas que muestran el nombre; se pausa con el mouse o el foco y queda quieto con «reducir movimiento». Atributos: solo lo que dicen las fichas de fábrica (no hay ruptura de puente térmico confirmada). Hoy: oscilobatiente, puerta corrediza y proyectante de aluminio. «Armá tu cotización» abre el recorrido en esa familia, ya en el modelo destacado, y «Ver ficha» lleva a su página; si una familia destacada no está en el catálogo, el botón lleva a la página de cotización con `?modelo=<código>` y el modelo escrito en el mensaje, y no hay «Ver ficha». PVC y bachas, cuando haya renders de fábrica sobre fondo blanco.
- **Una tarjeta por familia** del maestro (`TB-XX01`): foto si la tiene; si no, el dibujo de su categoría (`src/lib/preview.ts`).
- **Filtros:** rubro, categoría, color y ancho de mueble, más buscador por nombre o código TB. Aviso "Datos de prueba" mientras `prueba: true`.
- **Edificio interactivo por ambientes**, conectado con la grilla (`src/lib/building.ts`; debajo, botones por ambiente para teclado y mobile): PB–P1 balcones y escaleras → P2–P4 cocinas → P5–P6 baños → P7 vestidores. Cada categoría aparece una sola vez y cada piso es una escena con pocos elementos; los rótulos van en filas arriba de cada piso con línea guía. Tocar un elemento filtra su categoría; la llave de un ambiente filtra el ambiente; pasar por una tarjeta marca su categoría en el corte.
- **Recorrido guiado por ambiente** (10/12/2026; reemplaza al configurador por familia; `src/components/recorrido/`, estado en `src/state/recorrido.ts` y `RecorridoProvider.tsx`, textos en `recorrido` de los diccionarios). Una hoja con:
  - **Mapa de pasos** arriba, horizontal: un nodo por paso con su dibujo; con algo elegido, la foto de lo último elegido y un tilde (el tilde sale de la selección guardada, no se guarda aparte). El actual va con aro naranja. Se puede tocar cualquier paso; en mobile el mapa se desliza y centra el actual.
  - **Cinco recorridos:** cocina (8 pasos), baño (4), balcón (6), vestidor (1) y «Armá tus aberturas» (corredizas, ventanas de abrir, batientes) para las familias sin ambiente. Los pasos y qué categorías entran en cada uno están en `src/content/pasos.ts`.
  - **Paso:** las familias que lo resuelven (chips por categoría si agrupa varias). Un paso de una sola familia entra directo a ella.
  - **Familia:** un subpaso por vez con puntitos (medida o modelo → niveles → color → variante → «Revisá y agregalo»); elegir una opción avanza sola y los subpasos con una sola opción se saltan. Las combinaciones que no existen se ven apagadas; si se elige una igual, se toma la primera variante con ese valor. Al final, «Agregar a mi cotización» y «Agregar una nota». El resultado es un **código TB real**. **Sin precios** ("Precio a cotizar") y **sin cantidades** (el volumen sale del tamaño de obra del formulario).
  - **Al agregar:** el botón se vuelve un tilde, la foto vuela en arco hasta la franja, el número rueda y la hoja se desliza al siguiente paso sin tilde (hacia la derecha, con vuelta al principio). Con «reducir movimiento», solo el tilde. Arriba aparece «+ Otra medida de …» para volver a la misma familia.
  - **Cierre:** con todos los pasos con tilde, lo elegido en ese recorrido (con Editar y Quitar), «Seguí armando» con los otros recorridos, «Pedí tu cotización» y «Volver al catálogo».
  - **Franja fija abajo:** «Tu selección (n)» con las últimas miniaturas (se despliega la lista; Esc la pliega sin cerrar la hoja), «Salir» (todo queda guardado) y «Pedí tu cotización».
  - **Entradas:** botones «Armá tus aberturas / Armá tu balcón / baño / cocina / vestidor» (primero el foco: ventanas, barandas y mamparas) debajo de la bajada del catálogo (abren en el primer paso sin tilde, o en el cierre si están todos); tarjeta de la grilla, botón de la página de familia, destacado y «Editar» de la selección abren el recorrido en esa familia («Editar» y el destacado, ya en la confirmación con el modelo y su nota).
- **Página por familia:** `/catalogo/tb-xx-yy01/` y `/en/catalog/tb-xx-yy01/` (`src/views/FamilyPage.tsx`), generadas en el build: nombre, descripción, datos, tabla de modelos, relacionadas y botón que abre el recorrido en esa familia. La URL es el código en minúsculas. Las tarjetas de la grilla enlazan ahí, pero el clic común abre el recorrido. Están en el sitemap.
- **Banda final** (`src/sections/QuoteBand.tsx`, carbón): cuántos modelos hay en la selección y «Pedí tu cotización», que lleva a `/cotizar/`. El formulario ya no está en el catálogo.

## `/cotizar/` Pedí tu cotización

`/cotizar/` y `/en/quote/` (`src/views/QuotePage.tsx`, sección `src/sections/Quote.tsx`, la única fuente del formulario).

- **Arriba (hueso):** título «Pedí tu cotización.» y «Tu selección (n)» con la lista; «Editar» abre el recorrido en la misma página. Con la selección vacía: aviso de que se puede pedir igual, «Ver el catálogo» y los botones «Armá tu …» del recorrido.
- **Abajo (carbón, `#cotizar`):** «Tus datos y tu obra.», el formulario con la selección precargada (códigos TB y ambientes); al costado (en mobile, después), mail y WhatsApp. Se puede mandar sin modelos elegidos.
- La selección se guarda en el navegador y sigue entre páginas e idiomas.

## Formularios

- **Cotización (`/cotizar/`):** nombre*, empresa, teléfono o WhatsApp*, ubicación de la obra*, tamaño aproximado (unidades o m²), pisos, link del proyecto, ambientes (precargados), mensaje. Lleva los códigos TB elegidos.
- **Contacto (quiénes somos):** nombre*, teléfono o WhatsApp*, empresa, pisos, link del proyecto, obra.
- **Confirmación:** "Recibimos tu consulta. Te contactamos para responder tus dudas y armar tu cotización." Sin plazo.
- **Envío:** Google Apps Script → planilla (hoja «Consultas») + aviso por mail. Instalación del script en `formularios/README.md`; URL en `FORMS_ENDPOINT` (`src/content/site.ts`), envío en `src/lib/forms.ts`. Con `FORMS_ENDPOINT` en null no envían y muestran «Versión de prueba». Campo trampa `_hp` contra bots. Si se edita el script, publicar una versión nueva de la misma implementación para no cambiar la URL.

## Analítica

- **Google Analytics 4**, cargado desde `src/lib/analytics.tsx`. El ID va en `GA_ID` (`src/content/site.ts`); con `null` no carga nada.
- Eventos propios (`track()`): `configurator_open` (family; al abrir el recorrido en una familia, se conserva el nombre para no cortar la serie), `add_to_quote` (family, code), `generate_lead` (form: contacto | cotizacion; models), `whatsapp_click` (form), `mail_copy` (form). Las visitas, el scroll y los clics a otros sitios los mide GA4 solo.
- Recorrido (calculados en `eventos()` de `src/state/recorrido.ts`): `tour_start` (room, entry: tarjeta | ambiente | ficha | editar | destacado | cierre), `tour_suggestion_accept` y `tour_suggestion_skip` (room, step; skip lleva `via`) sobre el paso que propuso el recorrido, `tour_complete` (room, steps) al llegar al cierre agregando, `tour_exit` (room, step, reason: salir | cotizar | catalogo, done, total) al cerrar a mitad de camino. `room` puede ser `aberturas`. `tour_complete` se puede marcar como evento clave.
- En GA4, marcar `generate_lead` como evento clave.
- Usa cookies: la política de privacidad tiene que nombrarlo (`docs/tareas-mejora.md`).

## Idiomas

El sitio completo está en español e inglés.

- **Rutas:** español en la raíz (`/`, `/catalogo/`, `/cotizar/`), inglés bajo `/en/` (`/en/`, `/en/catalog/`, `/en/quote/`). Un layout raíz por idioma (`src/app/(es)`, `src/app/(en)`) para que `<html lang>` salga bien; canonical y hreflang en los metadatos.
- **Textos:** diccionarios `src/i18n/es.tsx` y `en.tsx` (mismas claves, tipo `Dict`), leídos con `useI18n()`.
- **Catálogo:** los filtros usan los valores del maestro (en español) y solo se traduce lo que se ve (`src/i18n/catalog-en.ts`). Familia o categoría sin traducción se ve en español. Medidas, detalles y variantes quedan en español.
- **Toggle ES | EN** en el encabezado y el menú mobile: el activo relleno en naranja; el otro enlaza a la misma página.

## Motion y accesibilidad

- El movimiento acompaña la lectura, nunca la retiene. Tramos fijados máx. ~320 vh.
- Con `prefers-reduced-motion`: sin secciones fijadas ni animaciones sincronizadas; todo estático y legible.
- Carrusel en mobile (`src/lib/carousel.ts`): solo la franja de productos (≤900px, cada 3 s) pasa sola y en bucle, mientras está a la vista; se pausa al tocarla y debajo una barra se llena hasta el siguiente paso. Pasa también con `prefers-reduced-motion` (excepción pedida el 09/12/2026).
- «De la fábrica a tu obra» en celular y tablet (<900px; pedido del usuario, 22/12/2026): una lista vertical, sin deslizar de costado. La línea baja con el scroll y enciende cada etapa al llegar.
- Inicio en celular y tablet (`src/sections/home/mobile.css`; 22/12/2026, para que no parezca un newsletter): fotos grandes con el título encima, tipografía grande, clientes y formulario sin recuadros y menos botones repetidos. Títulos en tres tamaños (`--m1` portada y cierre, `--m2` sección, `--m3` producto, etapa o frase): no sumar intermedios. China y Argentina: ver el punto siguiente.
- «Un equipo en China y en la Argentina» (`Equipo.tsx`, `equipoEscenas.tsx`, `equipo.css`; pedido del usuario, 22/12/2026): fotos con trazos infográficos y el texto de cada paso como subtítulo sobre su imagen. Desktop: una tira de 5 y otra de 3, todo a la vista. Celular y tablet: una foto a pantalla completa por paso, la siguiente sube y tapa a la anterior; el selector lleva a cada lugar. Reemplazó a un diorama isométrico (commit `f349a23`) que no convenció. Validación en Shenzhen muestra la planta de Perfect Display (foto del usuario); las demás (`public/equipo/`) son de stock aprobado, de `fotos-ilustrativas/`: Francesca Cinel (taller, muestra y perfil; Pexels), Nathan Cima (barco), Matias Santana (ciudad) y Sebastian Laverde (fachada), de Unsplash, más un recorte de `sin-decidir/logistica-ali-mkumbwa-unsplash.jpg`; mismo tratamiento de color y nombres de terceros difuminados. Los trazos van en coordenadas de cada foto: si se cambia una foto, hay que redibujarlos.
- Fotos de la obra de Sentire en Proyectos: mosaico de 4, de a dos (`.proy-fotos.hay` en `pages.css`); la fila de arriba va más alta. Se recortan los rótulos de otras empresas.
- **Ninguna foto se repite en el sitio**, tampoco recortada o con otro color (pedido del usuario, 22/12/2026). Donde se habla de la fábrica en China va la fábrica de Perfect Display: la foto real en Inicio y la vista aérea en Qué hacemos. Antes de sumar una, compararla a la vista con todas las demás.
- Las demás páginas en celular y tablet (22/12/2026): la misma escala de títulos (definida en `globals.css`). Qué hacemos: sin fotos; el edificio queda fijo arriba y se construye con cada etapa (`Construccion.tsx`). Proyectos: las fotos reales primero y de borde a borde. Catálogo: una sola acción a la vista por tarjeta («Sumar»; tocar la tarjeta abre el recorrido). Ficha: el botón de cotizar antes de los datos. Formularios sin recuadro.
- Mobile: sin scroll horizontal de la página (sí filas deslizables dentro de una sección); portada de ~7.200px; formularios compactos con mail y WhatsApp después; pie compacto; en el catálogo, edificio como miniatura fija arriba y recorrido como hoja inferior.
- Sin WebGL ni video.

## Referencias

- Mail y WhatsApp: `CONTACT` en `src/content/site.ts`.
- `referencia/prototipo-quienes-somos.html`: prototipo original, referencia de experiencia, no código final.
