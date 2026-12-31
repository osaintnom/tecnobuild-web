# Marca y copy

Los textos viven en `src/i18n/es.tsx` y `src/i18n/en.tsx`. Las restricciones de qué se puede afirmar están en `CLAUDE.md`.

## Mensaje

- **Tagline:** "Construimos con el mundo." En inglés: "Built with the world."
- **Orden del hero:** título → rótulo "Importación de terminaciones de obra:" → categorías con "+ Más" → bajada → botones. Arriba del título no va ningún rótulo.
- **Bajada:** (reemplazada por el hero aprobado el 17/12/2026, ver `docs/textos-portada.md`; antes: "Las traemos directo de fábrica, con un solo responsable desde la compra hasta tu obra.", que ya no va) Dice "hasta tu obra" porque la instalación es opcional. Sin nombrar el AMBA, para no acotar el público. "Terminaciones de obra" no se repite.
- **Registro:** español rioplatense con **vos** ("Pedí tu cotización", "Contanos tu obra").
- **Estilo:** hechos antes que adjetivos, frases cortas, voz activa. Evitar "líderes del mercado", "soluciones integrales", "equipo altamente capacitado".

## Llamados a la acción

| Dónde | Español | Inglés | Lleva a |
|---|---|---|---|
| Principal | Armá tu cotización | Build your quote | Catálogo (recorrido guiado) |
| Secundario | Contactanos | Get in touch | Formulario de contacto |
| Encabezado | Ver catálogo / Cotizar | View catalog / Get a quote | Catálogo / cotización |

Son siempre esos dos botones ("Armá tu obra" quedó descartado). La página de cotización (`/cotizar/`) se titula "Pedí tu cotización." WhatsApp es canal secundario.

## Inglés

Escrito como copy en inglés, no traducido frase por frase. Inglés americano. Mismos hechos y mismas restricciones que en español.

- Vocabulario: terminaciones → **fit-out** (nunca "finishes"); obra → site / project; AMBA → Greater Buenos Aires; niveles → tiers; grifería → faucets; mampara → shower enclosure; familia → product line.
- Rótulo del hero: "Imported fit-out for new developments:".

## Identidad visual

- **Colores:** carbón `#1C1C1C`, naranja `#D16B21`, hueso `#FAFAF5`, gris cálido `#ADADA8`.
- **Contraste:** botones con texto blanco en `#B5591A` (4.8:1). Texto naranja chico sobre hueso o blanco en `#A9520F` (`--naranja-osc`). Gris de texto sobre claro `#5C5B55`; bordes sobre carbón `#7E7D77`.
- **Texto chico:** rótulos en IBM Plex Mono con piso de 12px (`--mono-xs`) y 13px (`--mono-s`).
- **Botones:** "Armá tu cotización" es el único botón lleno; "Contactanos" es botón de texto con subrayado naranja y flecha (`.btn-text`).
- **Tipografía:** Archivo expandida (títulos), Inter (texto), IBM Plex Mono (rótulos, códigos, cotas).
- **Recurso de marca:** la barra naranja del logo es el hilo de toda la página.
- **Sin coordenadas geográficas** en el sitio.
- **Logo abreviado T.B:** vector en `public/marca/` (`tb.svg` con fondo carbón, `tb-carbon.svg` y `tb-hueso.svg` sin fondo, `tb-512.png` para el schema). Es el favicon (`src/app/icon.svg`, `apple-icon.png`). El encabezado muestra siempre TECNO.BUILD, también en mobile: el T.B no va en el encabezado (31/12/2026).

## Imágenes

Casi no hay material: los espacios de imagen quedan rotulados. Se puede usar IA para ambientes y texturas; **nunca** para obras, fábricas o personas presentadas como reales.
