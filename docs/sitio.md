# El sitio: páginas, formularios, idiomas y motion

Dos páginas. El foco es el **servicio de importación**: quiénes somos cuenta quiénes son y cómo trabajan; el catálogo es donde se elige y se cotiza.

Elementos globales: encabezado con "Quiénes somos", "Catálogo", "Tu selección (n)" y "Cotizar"; índice lateral de capítulos solo en quiénes somos (desktop); selector ES/EN.

## `/` Quiénes somos (corta)

1. **Hero** (carbón): fondo interactivo con TECNO.BUILD difuminado. Debajo de los botones, franja «Del catálogo» con 5 fotos de producto (`src/components/ProductStrip.tsx`, fotos achicadas en `public/portada/`); cada foto lleva a la página de su familia. Son fotos de producto, no obras. Copy en `marca-y-copy.md`.
2. **Quiénes somos** (carbón): texto corto; qué hacen (origen, importación, obra; en mobile, tarjetas que pasan solas; en pantallas más anchas, la línea naranja de arriba se llena sobre un paso y pasa al siguiente, solo mientras está a la vista) y dónde están: Hong Kong, Shenzhen (zona de fábricas), Miami (administración), Buenos Aires. El pie muestra los mismos cuatro lugares.
3. **De la fábrica a tu obra** (carbón, fijado y horizontal en desktop, ~220 vh; un ícono por etapa en `src/components/StageIcon.tsx` hasta tener fotos): Hong Kong (búsqueda) → Shenzhen (producción) → embarque en origen → tránsito → importación y despacho en Buenos Aires. Cada parada muestra el aviso que recibe el cliente. En mobile, tarjetas que se deslizan. Llegada: "Llegamos a tu obra." (entrega; instalación opcional).
4. **Todas las terminaciones. Un solo responsable.** (hueso, fijado): categorías + "Más" convergen en TECNO.BUILD. Tabla de dos columnas (varios proveedores / TECNO.BUILD, destacada); en mobile el dibujo va antes de la tabla. Los dos botones.
5. **El edificio** (hueso, fijado, ~200 vh): solo para mostrar, en 3D con CSS, sin WebGL (`src/components/Building3D.tsx`, `Building3DScenes.tsx`, `building3d.css`; mismas categorías que el corte de `src/lib/building.ts`). Se arma piso por piso al bajar, gira un poco, y cada piso aparece con sus productos marcados (el último, con glow). Luz y volumen (09/12/2026): sin contornos en los muebles; sombreado suave por cara, sombras de contacto en el piso y la pared (`Shadows` en `Building3D.tsx`; sin `filter` ni `border-radius` en esas sombras, porque Chrome deja de dibujarlas en 3D), luz de ventana desde la fachada y oclusión en los rincones. Las plantas son dos planos cruzados con un dibujo SVG (hojas largas o árbol de interior) y los productos tienen una sola sombra por pieza, no una por pata. Cada piso lleva decoración de contexto (plantas, alfombras, cuadros, revestimientos, heladera, lavarropas, bañera), siempre neutra y nunca naranja; los cuadros van hasta media altura porque más arriba los tapa la losa. Los productos son enlaces: **sin naranja en reposo** (09/12/2026); al pasar el mouse se tiñen de naranja y muestran su categoría, y llevan a `/catalogo/?cat=<categoría>#cat-results` (el catálogo lee `?cat=` y filtra). Fuera de los productos, el edificio lleva al catálogo. Sin un tramo extra para encender categorías. Se probó WebGL con Three.js (08/12/2026) y se descartó el 09/12/2026: pesado y lento; queda CSS 3D. Botón "Armá tu cotización". **En mobile (≤760px) la sección entera no se muestra** (09/12/2026).
6. **Empresas que confiaron en nosotros** (`src/sections/Clients.tsx`): una tarjeta por empresa, sin espacios vacíos, con nombre o logo, qué les trajimos y una línea nuestra. Cada una lleva su ficha `en`. Acepta una foto real de la obra (`foto` y `fotoAlt`, archivo en `public/clientes/`).
7. **Tus dudas:** las tres objeciones como desplegables, cerrados de entrada. "No los conozco": marca nueva (mediados de 2026), pero desde 2001 importa productos de computación con Eurotechnologie Group, y usa esa experiencia en la obra para simplificar la búsqueda de proveedores y la importación y bajar el costo de construir. La frase "terminaciones de excelente calidad al mejor precio" se usa solo ahí.
8. **Contacto** (carbón): formulario corto + mail y WhatsApp.

## `/catalogo/` Catálogo

- **Encabezado con destacados** (10/12/2026, estilo vitrina; `src/components/Featured.tsx`, `featured.css`, datos en `src/content/destacados.ts`, textos en `featured` de los diccionarios): el título del catálogo y el producto en un solo bloque de estudio (fondo, luz de ventana y sombra en CSS). Producto = render de fábrica sin fondo, con el vidrio translúcido (`public/catalogo/destacados/`, WebP). Rota cada 5 s con pestañas que muestran el nombre; se pausa con el mouse o el foco y queda quieto con «reducir movimiento». Atributos: solo lo que dicen las fichas de fábrica (no hay ruptura de puente térmico confirmada). Hoy: oscilobatiente, puerta corrediza y proyectante de aluminio. «Armá tu cotización» abre el configurador de esa familia y «Ver ficha» lleva a su página; si una familia destacada no está en el catálogo, el botón lleva al pedido con el modelo escrito en el mensaje y no hay «Ver ficha». PVC y bachas, cuando haya renders de fábrica sobre fondo blanco.
- **Una tarjeta por familia** del maestro (`TB-XX01`): foto si la tiene; si no, el dibujo de su categoría (`src/lib/preview.ts`).
- **Filtros:** rubro, categoría, color y ancho de mueble, más buscador por nombre o código TB. Aviso "Datos de prueba" mientras `prueba: true`.
- **Edificio interactivo por ambientes**, conectado con la grilla (`src/lib/building.ts`; debajo, botones por ambiente para teclado y mobile): PB–P1 balcones y escaleras → P2–P4 cocinas → P5–P6 baños → P7 vestidores. Cada categoría aparece una sola vez y cada piso es una escena con pocos elementos; los rótulos van en filas arriba de cada piso con línea guía. Tocar un elemento filtra su categoría; la llave de un ambiente filtra el ambiente; pasar por una tarjeta marca su categoría en el corte.
- **Configurador por familia** ("armá tu 0 km"): medida o modelo → opciones de esa medida (niveles, color, variante; las combinaciones que no existen se ven apagadas) → campo libre de personalización → "Agregar a mi cotización" → otra medida, ver la selección o seguir eligiendo. El resultado es un **código TB real**. **Sin precios** ("Precio a cotizar") y **sin cantidades** (el volumen sale del tamaño de obra del formulario).
- **Página por familia:** `/catalogo/tb-xx-yy01/` y `/en/catalog/tb-xx-yy01/` (`src/views/FamilyPage.tsx`), generadas en el build: nombre, descripción, datos, tabla de modelos, relacionadas y botón al configurador. La URL es el código en minúsculas. Las tarjetas de la grilla enlazan ahí, pero el clic común sigue abriendo el configurador. Están en el sitemap.
- **Pedí tu cotización** al final, con la selección precargada (códigos TB y ambientes). La selección se guarda en el navegador y sigue entre páginas e idiomas.

## Formularios

- **Cotización (catálogo):** nombre*, empresa, teléfono o WhatsApp*, ubicación de la obra*, tamaño aproximado (unidades o m²), pisos, link del proyecto, ambientes (precargados), mensaje. Lleva los códigos TB elegidos.
- **Contacto (quiénes somos):** nombre*, teléfono o WhatsApp*, empresa, pisos, link del proyecto, obra.
- **Confirmación:** "Recibimos tu consulta. Te contactamos para responder tus dudas y armar tu cotización." Sin plazo.
- **Envío:** Google Apps Script → planilla (hoja «Consultas») + aviso por mail. Instalación del script en `formularios/README.md`; URL en `FORMS_ENDPOINT` (`src/content/site.ts`), envío en `src/lib/forms.ts`. Con `FORMS_ENDPOINT` en null no envían y muestran «Versión de prueba». Campo trampa `_hp` contra bots. Si se edita el script, publicar una versión nueva de la misma implementación para no cambiar la URL.

## Analítica

- **Google Analytics 4**, cargado desde `src/lib/analytics.tsx`. El ID va en `GA_ID` (`src/content/site.ts`); con `null` no carga nada.
- Eventos propios (`track()`): `configurator_open` (family), `add_to_quote` (family, code), `generate_lead` (form: contacto | cotizacion; models), `whatsapp_click` (form), `mail_copy` (form). Las visitas, el scroll y los clics a otros sitios los mide GA4 solo.
- En GA4, marcar `generate_lead` como evento clave.
- Usa cookies: la política de privacidad tiene que nombrarlo (`docs/tareas-mejora.md`).

## Idiomas

El sitio completo está en español e inglés.

- **Rutas:** español en la raíz (`/`, `/catalogo/`), inglés bajo `/en/` (`/en/`, `/en/catalog/`). Un layout raíz por idioma (`src/app/(es)`, `src/app/(en)`) para que `<html lang>` salga bien; canonical y hreflang en los metadatos.
- **Textos:** diccionarios `src/i18n/es.tsx` y `en.tsx` (mismas claves, tipo `Dict`), leídos con `useI18n()`.
- **Catálogo:** los filtros usan los valores del maestro (en español) y solo se traduce lo que se ve (`src/i18n/catalog-en.ts`). Familia o categoría sin traducción se ve en español. Medidas, detalles y variantes quedan en español.
- **Toggle ES | EN** en el encabezado y el menú mobile: el activo relleno en naranja; el otro enlaza a la misma página.

## Motion y accesibilidad

- El movimiento acompaña la lectura, nunca la retiene. Tramos fijados máx. ~320 vh.
- Con `prefers-reduced-motion`: sin secciones fijadas ni animaciones sincronizadas; todo estático y legible.
- Carruseles en mobile (`src/lib/carousel.ts`): la franja «Del catálogo» (≤900px, cada 3 s), las tarjetas Origen · Importación · Obra y las etapas del recorrido (≤700px, cada 5 s) pasan solas y en bucle, solo mientras están a la vista; se pausan al tocarlas. Debajo de cada una, una barra se llena hasta el siguiente paso. Pasan también con `prefers-reduced-motion` (excepción pedida el 09/12/2026, solo para estas tres filas).
- Mobile: sin scroll horizontal de la página (sí filas deslizables dentro de una sección); portada de ~7.200px; formularios compactos con mail y WhatsApp después; pie compacto; en el catálogo, edificio como miniatura fija arriba y configurador como hoja inferior.
- Sin WebGL ni video.

## Referencias

- Mail y WhatsApp: `CONTACT` en `src/content/site.ts`.
- `referencia/prototipo-quienes-somos.html`: prototipo original, referencia de experiencia, no código final.
