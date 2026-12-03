# TECNO.BUILD — Web "Quiénes Somos"

Contexto y decisiones del proyecto. Leer antes de modificar el sitio. Si una tarea contradice algo de acá, consultar antes de cambiarlo.

## La empresa (confirmado)

- **TECNO.BUILD by Eurotechnologie Group.** Proveedor de terminaciones de edificios: producto importado directo de fábrica, con un solo responsable. **La instalación es un servicio opcional** (decidido el 30/11/2026): se puede importar sin instalar; si el cliente la suma, la hacen especialistas en el AMBA. Nunca presentarla como incluida u obligatoria («Instalación opcional», «si querés, también lo instalamos»).
- **Categorías:** pisos y revestimientos, puertas, cocinas, baños.
- **Origen:** selección de fábricas en Asia. Shenzhen (China) es la zona donde están muchas de las fábricas con las que trabajan; no es una oficina. Visitan las fábricas y prueban muestras antes de comprar en volumen. No hay inspección pre-embarque ni certificaciones: no afirmarlas.
- **Oficinas:** Hong Kong (búsqueda de fábricas), Miami (administración; **no** es centro de compras ni de logística: no mencionar logística en Miami), Buenos Aires (venta e instalación). El producto viaja **directo de la fábrica a la Argentina**.
- **Alcance:** AMBA.
- **Respaldo:** Eurotechnologie Group, grupo que importa **productos de computación** desde **2001** (confirmado el 02/12/2026; en el sitio: "desde 2001" / "since 2001"; `foundingDate` en el JSON-LD).
- **Inicio de TECNO.BUILD:** la marca arrancó a mediados de 2026. Es nueva como nombre, pero la experiencia importando viene de Eurotechnologie (computación); así se responde "No los conozco".
- **Link a Eurotechnologie Group:** cada vez que aparezca "Eurotechnologie Group" en el sitio (hero, quiénes somos, tus dudas, pie de las dos páginas y cualquier sección nueva) va como link a https://www.eurotechnologie.co/ en pestaña nueva. Usar el componente `EtgLink` (`src/components/EtgLink.tsx`); la URL está en `src/content/site.ts`.
- **Cliente principal:** desarrolladoras y constructoras. Decide el dueño o director.
- **Competencia:** fabricantes nacionales y distribuidores locales.
- **Objeciones a responder:** "no los conozco", "¿y si se atrasa?", "¿y si algo falla?".

## Mensaje y tono

- **Tagline:** "Construimos con el mundo." — lleva una bajada corta que dice qué hacen. Orden del hero (26/11/2026): título → rótulo "Importación de terminaciones de obra:" con las categorías → bajada "Las traemos directo de fábrica, con un solo responsable desde la compra hasta tu obra." (30/11/2026: ya no dice «hasta la instalación», porque la instalación es opcional) (así "terminaciones de obra" no se repite). La bajada no nombra el AMBA, para no acotar el público. En inglés: "Built with the world." (decidido el 26/11/2026; reemplaza "We build with the world.").
- **Rótulo de categoría en el hero:** "Importación de terminaciones de obra:", debajo del título y antes de las categorías; la bajada va después de las categorías.
- **Esencia interna (no publicar como claim):** "Nos hacemos cargo."
- **Registro:** español rioplatense con **vos** ("Pedí tu cotización", "Contanos tu obra").
- **Llamados a la acción (26/11/2026):** siempre los mismos dos botones: "Armá tu cotización" (lleva al configurador del catálogo) y "Contactanos" (lleva al formulario de contacto, para preguntar). No usar "Armá tu obra". En el encabezado: "Ver catálogo" y "Cotizar". En el catálogo, el formulario se titula "Pedí tu cotización." WhatsApp es canal secundario.
- **Estilo:** hechos antes que adjetivos, frases cortas, voz activa. Evitar "líderes del mercado", "soluciones integrales", "equipo altamente capacitado".

## Lo que NO se puede afirmar todavía

- Garantía con años definidos, plazos en contrato, equipo propio de instalación (hoy hay subcontratistas: decir "trabajamos con especialistas" o "si la sumás, nos hacemos cargo de la instalación", nunca "nuestro equipo de instaladores").
- Obras, testimonios o cifras: no existen aún, salvo el cliente de abajo. Nunca poner frases entre comillas como si las dijera un cliente.
- **Empresas que confiaron:** `src/sections/Clients.tsx`, una tarjeta por empresa, sin espacios vacíos. Primer y único cliente hasta ahora (26/11/2026): **Sentire** (desarrolladora, Buenos Aires, sentire.com.ar): les trajimos barandas y puertas y están muy conformes. Logo: `public/clientes/sentire.svg`, bajado de su sitio y pasado de blanco a carbón. Los nombres, lo que se les trajo y los logos los pasa TECNO.BUILD; nunca inventarlos. La tarjeta acepta una foto real de la obra (`foto` y `fotoAlt` en `Clients.tsx`, archivo en `public/clientes/`); de Sentire todavía no hay (pedida el 26/11/2026). Nunca usar una foto de catálogo o de IA en su lugar.
- Plazos concretos de cada etapa ("a definir").
- Confirmación del formulario: "Recibimos tu consulta. Te contactamos para responder tus dudas y armar tu cotización." — **sin plazo** (no "en el día").
- "Mejor precio" solo con cautela, sin números.

## Identidad visual

- **Colores:** carbón `#1C1C1C`, naranja `#D16B21` (botones con texto blanco: `#B5591A`, 4.8:1; antes `#BF5F1A`, que daba 4.3:1 — cambiado el 26/11/2026), hueso `#FAFAF5`, gris cálido `#ADADA8`.
- **Texto chico (26/11/2026):** rótulos en IBM Plex Mono con piso de 12px (`--mono-xs`) y 13px (`--mono-s`). Gris de texto sobre claro `#5C5B55`; bordes sobre carbón `#7E7D77`. Texto naranja chico sobre hueso o blanco: `#A9520F` (`--naranja-osc`), porque el naranja de botón no llega a 4.5:1 en letra chica sobre claro.
- **Jerarquía de botones:** «Armá tu cotización» es el único botón lleno; «Contactanos» va como botón de texto con subrayado naranja y flecha (`.btn-text`).
- **Tipografía:** Archivo expandida (títulos), Inter (texto), IBM Plex Mono (rótulos, códigos, cotas). Sin coordenadas geográficas en el sitio (sacadas el 26/11/2026).
- **Recurso de marca:** la barra/línea naranja del logo es el hilo de toda la página.
- **Imágenes:** casi no hay material. Los espacios de imagen quedan rotulados. Se puede usar IA para ambientes y texturas; **nunca** para obras, fábricas o personas presentadas como reales.

## Estructura: dos páginas

El foco es el **servicio de importación**. Quiénes somos cuenta quiénes son y cómo trabajan; el catálogo es donde se elige y se cotiza.

### `/` Quiénes somos (corta)
1. **Hero** (carbón) — "Construimos con el mundo." y, debajo, "Importación de terminaciones de obra:" seguido de las categorías con "+ Más" (sin rótulo arriba del título). Después, la bajada de qué hacen (sin AMBA). Botones: "Armá tu cotización" y "Contactanos". Fondo interactivo con TECNO.BUILD difuminado. Debajo de los botones, franja «Del catálogo» con 5 fotos de producto (`src/components/ProductStrip.tsx`, fotos achicadas en `public/portada/`); cada foto lleva a la página de su familia (`/catalogo/tb-xx01/`). Son fotos de producto, no obras.
2. **Quiénes somos** (carbón) — texto corto; qué hacen (origen, importación, obra; en mobile, tarjetas que se deslizan) y dónde están: Hong Kong, Shenzhen (zona de fábricas), Miami (administración), Buenos Aires. El pie de página muestra los mismos cuatro lugares.
3. **De la fábrica a tu obra** (carbón, fijado y horizontal en desktop, ~220 vh; un ícono de línea por etapa en `src/components/StageIcon.tsx` hasta tener fotos) — recorrido con seguimiento: Hong Kong (búsqueda) → Shenzhen (producción) → embarque en origen → tránsito → importación y despacho en Buenos Aires. Cada parada muestra el aviso que recibe el cliente. En mobile, las etapas son tarjetas que se deslizan (sin lista vertical larga). Llegada: "Llegamos a tu obra." (entrega; instalación opcional).
4. **Todas las terminaciones. Un solo responsable.** (hueso, fijado) — categorías + "Más" convergen en TECNO.BUILD. La comparación es una tabla de dos columnas (varios proveedores / TECNO.BUILD, destacada); en mobile el dibujo va antes de la tabla. Botones: "Armá tu cotización" y "Contactanos".
5. **El edificio** (hueso, fijado, ~200 vh) — solo para mostrar, **en 3D** (03/12/2026; `src/components/Building3D.tsx`, hecho con CSS 3D, sin WebGL, estilos en `building3d.css`: maqueta abierta adelante con losas con espesor, columnas, medianera, fachada vidriada, solado por ambiente, luz cálida, balcón en voladizo con baranda de vidrio, alero y azotea con tanque; los productos son volúmenes armados con cajas en `Building3DScenes.tsx`, con las mismas categorías del corte de `lib/building.ts`; gira un poco al bajar): se arma piso por piso al bajar (cada piso baja a su lugar) y cada piso aparece con sus productos ya marcados (el último agregado, con glow). Sin un tramo extra para encender categorías. Botón "Armá tu cotización" al catálogo. **En mobile (≤760px) no se muestran el edificio ni la lista de pisos** (30/11/2026): queda el texto y el botón al catálogo, que es donde vive el diagrama.
6. **Empresas que confiaron en nosotros** — tarjeta por empresa: nombre o logo, qué les trajimos y una línea nuestra.
7. **Tus dudas** — las tres objeciones, como desplegables, todas cerradas de entrada. "No los conozco": TECNO.BUILD es nueva como marca (arrancó a mediados de 2026), pero desde 2001 importa con Eurotechnologie Group, trayendo productos de computación; ahora usa esa experiencia en la obra para simplificar la búsqueda de proveedores y la importación, y bajar el costo de construir; trae "terminaciones de excelente calidad al mejor precio" (frase pedida por TECNO.BUILD el 26/11/2026, se usa solo ahí).
8. **Contacto** (carbón) — consulta corta (nombre, teléfono, empresa, obra) + mail y WhatsApp.

### `/catalogo/` Catálogo
- **Una tarjeta por FAMILIA** del maestro (`TB-XX01`). Si la familia tiene foto se muestra la foto; si no, el dibujo de su categoría (`src/lib/preview.ts`).
- **Filtros:** rubro, categoría, color y ancho de mueble, más buscador por nombre o código TB. Aviso visible de "Datos de prueba" mientras `prueba: true`.
- **Edificio interactivo por ambientes**, conectado con la grilla (debajo, botones por ambiente para teclado y mobile): PB–P1 balcones y escaleras → P2–P4 cocinas → P5–P6 baños → P7 vestidores. **Cada categoría aparece una sola vez** y cada piso es una escena con pocos elementos; los rótulos van en filas arriba de cada piso con una línea guía. Cada elemento del corte es una categoría real (tocarlo filtra esa categoría); la llave de un ambiente filtra el ambiente; pasar por una tarjeta marca su categoría en el corte. El dibujo está en `src/lib/building.ts`.
- **Configurador por familia:** medida o modelo → opciones de esa medida (niveles, color, variante) → nota. El resultado es un **código TB real**, que viaja en el pedido de cotización.
- **Página por familia:** `/catalogo/tb-xx-yy01/` y `/en/catalog/tb-xx-yy01/` (`src/views/FamilyPage.tsx`), generadas en el build: nombre, descripción, datos, tabla de modelos con códigos TB (leída de `public/catalogo/modelos/`), relacionadas y botón al configurador. La URL es el código en minúsculas, así no cambia si cambia el nombre. Las tarjetas de la grilla enlazan a esa página, pero el clic común sigue abriendo el configurador. Están en el sitemap.
- **Pedí tu cotización** al final, con la selección precargada (códigos TB y ambientes).
- La selección se guarda en el navegador y sigue al pasar de una página a otra.

## Datos del catálogo

- **Fuente:** maestro de modelos `TB-modelos-MAESTRO.xlsx` en Google Drive (https://docs.google.com/spreadsheets/d/1vYpnhjEOooUanQZTBZ0ZnlMYpQCUTuNG/edit). Hojas: Familias (una fila por familia) y Modelos (una fila por código TB). Todavía no está confirmado: son todos los modelos.
- **El repo es público: el maestro nunca va al repo** (`data/*.xlsx` está en `.gitignore`). Tiene columnas internas que **jamás se publican**: proveedor, código de proveedor, costo y precio.
- **Sincronizar:** bajar el maestro a `data/TB-modelos-MAESTRO.xlsx` y correr `npm run sync:catalogo`. El script (`scripts/sync-catalogo.mjs`) copia solo una lista cerrada de columnas públicas y solo lo activo, y genera:
  - `src/content/catalogo.json`: índice de familias (va dentro de la página).
  - `public/catalogo/modelos/<FAMILIA>.json`: modelos de cada familia (se cargan al abrir el configurador).
- **Ambiente** de cada familia: columna "Ambiente" del maestro si existe; si no, sale de "Línea" (Cocina/Lavadero → cocinas, Baño → baños, Vestidor → vestidores, Barandas/Escaleras/Vidrio estructural/Puertas → balcones y escaleras).
- **Orden:** columna "Orden" del maestro si existe; si no, por categoría (bachas y grifería primero, accesorios al final).
- **Fotos:** `public/catalogo/fotos/<FAMILIA>/principal.(webp|jpg|png)`; el script las detecta. Sin foto se ve el dibujo.
- **Colores:** muestra aproximada en `COLOR_HEX` (`src/content/catalog.ts`) hasta que el maestro tenga una hoja Colores.
- **Mensaje de quiénes somos:** sigue nombrando pisos y revestimientos, puertas, cocinas y baños (categorías confirmadas). El maestro de prueba todavía no tiene pisos ni puertas: revisar cuando se confirme.

Elementos globales: encabezado con "Quiénes somos", "Catálogo", "Tu selección (n)" y "Cotizar"; índice lateral de capítulos solo en quiénes somos (desktop); selector ES/EN (ver "Versión en inglés").

## Configurador ("armá tu 0 km")

- Por familia: **medida o modelo → opciones de esa medida (niveles, color, variante; las combinaciones que no existen se ven apagadas) → campo libre de personalización → "Agregar a mi cotización"** → otra medida, ver la selección o seguir eligiendo.
- **Sin precios** ("Precio a cotizar") y **sin cantidades** (el volumen sale del tamaño de obra del formulario).
- Vive en el catálogo; desde quiénes somos se llega con "Armá tu cotización" o "Cotizar".
- Los modelos salen del maestro (ver "Datos del catálogo").

## Formulario de cotización

- **Cotización (catálogo):** nombre*, empresa, teléfono o WhatsApp*, ubicación de la obra*, tamaño aproximado (unidades o m²), pisos de la obra, link para ver el proyecto (web, renders, planos o Instagram), ambientes (precargados desde la selección), mensaje. Lleva los códigos TB elegidos.
- **Contacto (quiénes somos):** nombre*, teléfono o WhatsApp*, empresa, pisos de la obra, link del proyecto, obra. Pisos y link se sumaron el 30/11/2026 para estimar el tamaño del cliente antes de llamar.
- **Envío (30/11/2026):** Google Apps Script → planilla de Google (hoja «Consultas») + aviso a facundo@tecno.build. Script e instrucciones en `docs/formularios/`; la URL va en `FORMS_ENDPOINT` (`src/content/site.ts`) y el envío en `src/lib/forms.ts`. Mientras `FORMS_ENDPOINT` sea null, no envían y muestran «Versión de prueba». Campo trampa `_hp` contra bots. **Conectado el 02/12/2026:** planilla «TECNO.BUILD · Consultas web» y proyecto de Apps Script «TECNO.BUILD formularios», los dos en la cuenta **facundo@tecno.build** (los avisos salen desde esa cuenta, dentro del dominio, para que no caigan en spam; antes estaban en olisaintnom@gmail.com y llegaban como spam). Si se edita el script, publicar una versión nueva de la misma implementación para no cambiar la URL.

## Versión en inglés (i18n)

Decisión del 26/11/2026: **el sitio completo se traduce al inglés** (reemplaza la idea anterior de una página aparte para fábricas chinas, que queda como posible sección futura).

- **Rutas:** español en la raíz (`/`, `/catalogo/`), inglés bajo `/en/` (`/en/`, `/en/catalog/`). Cada idioma tiene su layout raíz (`src/app/(es)`, `src/app/(en)`) para que `<html lang>` salga bien en el HTML estático; canonical y hreflang en los metadatos.
- **Textos:** todo el copy vive en `src/i18n/es.tsx` y `src/i18n/en.tsx` (mismas claves, controladas por el tipo `Dict`). Los componentes lo leen con `useI18n()`. **No escribir textos sueltos en los componentes:** agregarlos a los dos diccionarios.
- **Catálogo:** el maestro está en español; los filtros usan los valores del maestro y solo se traduce lo que se ve (`src/i18n/catalog-en.ts`: rubros, categorías, colores, ambientes, rótulos del corte y nombre/subtítulo/descripción de cada familia). Familia o categoría nueva sin traducción → se ve en español hasta agregarla. Las medidas, detalles y variantes de cada modelo quedan en español (a futuro: columnas en inglés en el maestro).
- **Toggle ES | EN** en el encabezado (y en el menú mobile): el idioma activo queda relleno en naranja; el otro es el link a la misma página en ese idioma. La selección del catálogo sigue al cambiar de idioma.
- **Inglés:** escrito como copy en inglés, no traducido frase por frase. Inglés americano. Mismos hechos y mismas restricciones que en español (nada de garantías, plazos ni equipo propio).
  - Vocabulario: terminaciones → **fit-out** (nunca "finishes"); obra → site / project; AMBA → Greater Buenos Aires; niveles → tiers; grifería → faucets; mampara → shower enclosure; familia → product line.
  - Hero: "Built with the world." con el rótulo "Imported fit-out for new developments:". Botones: "Build your quote" y "Get in touch" (decidido el 26/11/2026; reemplaza "Plan your fit-out"); en el encabezado "View catalog" y "Get a quote".
- Clientes (`src/sections/Clients.tsx`): cada empresa lleva su ficha `en`.

## Motion y accesibilidad

- El movimiento acompaña la lectura, nunca la retiene. Tramos fijados máx. ~320 vh.
- Con `prefers-reduced-motion`: sin secciones fijadas ni animaciones sincronizadas; todo estático y legible.
- En mobile: sin scroll horizontal de la página (las filas deslizables dentro de una sección sí: fotos, pasos, etapas); portada de ~7.200px (antes ~10.300); formularios compactos con mail y WhatsApp después del formulario; pie compacto; edificio como miniatura fija arriba; configurador como hoja inferior.
- Sin WebGL ni video (no aportan hoy).

## Estado y pendientes

- `docs/referencia/prototipo-quienes-somos.html`: prototipo navegable en un solo archivo (HTML + CSS + JS sin dependencias). Referencia de experiencia, no código final.
- **Frontend (etapa 8) en curso:** Next.js + TypeScript + GSAP/ScrollTrigger + Lenis, export estático (`out/`). Dos páginas (quiénes somos y catálogo); estructura en `README.md`.
- Próximas etapas: 6 design system · 7 copy definitivo · 8 frontend (stack recomendado: Next.js + TypeScript, GSAP/ScrollTrigger, Lenis para smooth scroll en desktop) · 9 responsive · 10 performance y accesibilidad.
- **SEO y búsqueda con IA (26/11/2026):** revisión en `docs/revision/2026-11-26-revision-diseno-seo.md`. Dominio final: **tecno.build** (`SITE_URL` en `src/content/site.ts`); canonical, sitemap y schema apuntan ahí. **En línea desde el 30/11/2026:** DNS en GoDaddy (4 A + 4 AAAA a GitHub Pages, `www` CNAME a `osaintnom.github.io`), dominio cargado en Settings → Pages, HTTPS forzado (Let's Encrypt). En GoDaddy también está el mail de Google Workspace (MX, SPF, DKIM, DMARC, TXT de Google): no tocarlos. Search Console: propiedad de dominio `tecno.build` (cuenta olisaintnom@gmail.com, verificada por TXT) con `sitemap.xml` enviado. Cada cambio de DNS en GoDaddy pide un código por SMS. `robots.txt` y `sitemap.xml` salen de `src/app/robots.ts` y `src/app/sitemap.ts`; favicon `src/app/icon.svg` + `apple-icon.png`; imagen para compartir `og.png` por idioma (`src/lib/og.tsx`, se genera en el build y baja Archivo y Plex Mono de Google Fonts); JSON-LD en `src/components/StructuredData.tsx` (Organization con Eurotechnologie como `parentOrganization`, WebSite y FAQPage desde «Tus dudas»). Página o pregunta nueva → sumarla al sitemap o al schema.
- Datos pendientes: confirmar el maestro (qué se publica), hoja Colores, fotos por familia, plazos por etapa, fotos.
- **WhatsApp (02/12/2026):** +54 9 11 6107-1166 (`CONTACT.whatsapp` en `src/content/site.ts`); en los formularios es link a wa.me.
- **Logo abreviado T.B (02/12/2026):** vector en `public/marca/` (`tb.svg` con fondo carbón, `tb-carbon.svg` y `tb-hueso.svg` sin fondo, `tb-512.png` para el schema). Es el favicon (`src/app/icon.svg`, `apple-icon.png`). El encabezado muestra TECNO.BUILD en desktop y T.B en mobile (≤760px, SVG en `PageChrome.tsx`).

## Flujo de trabajo

- Cada cambio terminado y verificado se commitea y se sube a `main`: así se publica solo en https://tecno.build/ (GitHub Pages; la dirección vieja de github.io redirige ahí) y se revisa ahí.
- Antes de subir: `npm run build` sin errores y una revisión en el navegador (desktop y mobile).
- Después de subir: confirmar que el workflow "Publicar en GitHub Pages" terminó bien.

## Documentos de referencia (claude.ai)

- Estrategia (Etapa 2): https://claude.ai/artifact/WQTsMND4MLxDUPjSPjciLt
- Conceptos (Etapa 3): https://claude.ai/artifact/XrP2Pt1wV32LJ5nVg75SfR
- Arquitectura (Etapa 4): https://claude.ai/artifact/6mzaeuSzL5QWGA2mKVLior
- Guion de scroll (Etapa 5): https://claude.ai/artifact/CySNsb1sszENK9YAn19aq7
- Manual de marca Bases v1: https://claude.ai/artifact/Vt6EVoj48Go1CFP8YthbJF
