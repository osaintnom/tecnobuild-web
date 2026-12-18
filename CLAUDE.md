# TECNO.BUILD: sitio web

Sitio estático (Next.js + TypeScript, GSAP, Lenis) en español e inglés: quiénes somos (`/`), catálogo (`/catalogo/`) y cotización (`/cotizar/`). Si una tarea contradice algo de acá o de `docs/`, consultar antes de cambiarlo.

**El repo es público.** Datos internos (costos, proveedores, cuentas, enlaces privados, estrategia) van en `CLAUDE.local.md`, que no se sube.

## La empresa

- **TECNO.BUILD by Eurotechnologie Group:** terminaciones de obra importadas directo de fábrica, desde China. Foco hoy: vidrio y aluminio (barandas, ventanas, mamparas); cocinas, baños, pisos y puertas se pueden traer pero no se muestran en la portada ni en las páginas de detalle: solo una línea, «Si necesitás otra terminación, también la traemos.». Nunca «expertos en vidrio». Sin «un solo responsable» ni «un solo contacto».
- **Instalación opcional**, nunca incluida ni obligatoria. Si el cliente la suma, la hacen especialistas en el AMBA.
- **Origen:** fábricas en Asia. Shenzhen es zona de fábricas, no una oficina. Visitan las fábricas y prueban muestras antes de comprar en volumen.
- **Oficinas:** Hong Kong (búsqueda de fábricas) y Buenos Aires (venta e instalación). Miami no es parte de TECNO.BUILD: no se menciona. El producto viaja directo de la fábrica a la Argentina.
- **Validación en Shenzhen** (confirmada 18/12/2026): equipo en China que contacta a la fábrica directo; con el pedido en firme, el producto se revisa en Shenzhen junto a Perfect Display (materiales, envío y medidas contra el plano) antes de enviarlo. No es oficina ni depósito propio de TECNO.BUILD.
- **Alcance:** AMBA.
- **Respaldo:** Eurotechnologie Group exporta desde China a Latinoamérica desde 2004 (tecnología y productos varios; Eurocase y T-GO son del grupo). Hecho corregido por el usuario el 18/12: «exporta», no «importa». TECNO.BUILD arrancó a mediados de 2026.
- **Cliente principal:** desarrolladoras y constructoras.

## Qué se puede afirmar

Solo hechos confirmados. Todavía no hay, así que no se mencionan:

- Garantía con años, plazos en contrato o por etapa ("a definir"), plazo de respuesta.
- Certificaciones.
- Equipo propio de instalación: decir "trabajamos con especialistas".
- Obras, testimonios, cifras ni frases entre comillas de clientes. "Mejor precio", con cautela y sin números.

Único cliente: **Sentire** (desarrolladora, Buenos Aires): barandas y puertas. Nombres, logos y detalles de clientes los pasa TECNO.BUILD; nunca inventarlos ni usar fotos de catálogo o IA como si fueran de su obra.

## Reglas al programar

- Todo texto visible va en `src/i18n/es.tsx` **y** `en.tsx`, nunca suelto en un componente.
- "Eurotechnologie Group" siempre enlazado, con `EtgLink` (`src/components/EtgLink.tsx`).
- Español rioplatense con **vos**. En inglés, terminaciones = "fit-out".

## Leer antes de tocar

- Qué vende TECNO.BUILD (base de la promesa del sitio) → `docs/oferta.md`
- Mejoras pendientes de la revisión del 09/12/2026 → `docs/tareas-mejora.md`
- Textos, botones, colores, tipografía, logo o imágenes → `docs/marca-y-copy.md`
- Secciones, catálogo, recorrido guiado, formularios, idiomas o animaciones → `docs/sitio.md`
- Maestro de modelos, sincronización o fotos del catálogo → `docs/catalogo-datos.md`
- Dominio, DNS, SEO o metadatos → `docs/publicacion-y-seo.md`

## Flujo de trabajo

1. Antes de subir: `npm run lint` y `npm run build` sin errores, y revisión en el navegador (desktop y mobile).
2. Cada cambio terminado y verificado se commitea y se sube a `main`; así se publica en https://tecno.build/.
3. Después de subir: confirmar que el workflow "Publicar en GitHub Pages" terminó bien.

## Pendientes

Confirmar el maestro (qué se publica), hoja Colores, fotos (por familia, etapas y obra de Sentire), plazos por etapa, medidas y detalles de modelos en inglés.
