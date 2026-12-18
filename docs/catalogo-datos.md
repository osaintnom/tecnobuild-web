# Datos del catálogo

- **Fuente:** maestro `TB-modelos-MAESTRO.xlsx` en Google Drive (el enlace no va al repo; está en `CLAUDE.local.md`). Hojas: Familias (una fila por familia) y Modelos (una fila por código TB). Todavía no está confirmado.
- **El repo es público.** El maestro nunca va al repo (`data/*.xlsx` en `.gitignore`). Proveedor, código de proveedor, costo y precio **jamás se publican**.
- **Sincronizar:** bajar el maestro a `data/TB-modelos-MAESTRO.xlsx` y correr `npm run sync:catalogo`. El script (`scripts/sync-catalogo.mjs`) copia solo una lista cerrada de columnas públicas y solo lo activo, y genera:
  - `src/content/catalogo.json`: índice de familias.
  - `public/catalogo/modelos/<FAMILIA>.json`: modelos de cada familia (se cargan al abrir una familia en el recorrido).
- **Aberturas (10/12/2026):** archivo aparte `data/TB-aberturas-2026.12.xlsx` (mismas hojas y columnas públicas que el maestro; 19 familias y 33 modelos, de los catálogos de aluminio y PVC de 12.2026). Guardarlo en Drive junto al maestro. El script lee el maestro y además todo `data/TB-aberturas*.xlsx`. Si el maestro no está en `data/`, conserva las familias que ya tiene `catalogo.json` y actualiza solo las aberturas. Cuando entren al circuito de proveedores, pasarlas al maestro y borrar este archivo.
- **Familias sin ambiente:** la línea "Aberturas" se publica sin ambiente: aparece en la grilla, los filtros y el pedido, no en el corte del edificio. En el recorrido guiado tiene el suyo, «Armá tus aberturas». Una familia sin ambiente que no sea del rubro Aberturas rompe el build.
- **Categoría nueva → paso del recorrido:** cada categoría tiene que estar en un paso de `src/content/pasos.ts` (y el paso nuevo, con nombre en `recorrido.pasos` de `es.tsx` y `en.tsx`). Si después de `sync:catalogo` hay una categoría sin paso, `npm run build` y `npm run dev` fallan con la lista de las que faltan.
- **Ambiente:** columna "Ambiente" si existe; si no, sale de "Línea" (Cocina/Lavadero → cocinas, Baño → baños, Vestidor → vestidores, Barandas/Escaleras/Vidrio estructural/Puertas → balcones y escaleras).
- **Orden:** columna "Orden" si existe; si no, por categoría (bachas y grifería primero, accesorios al final).
- **Fotos:** `public/catalogo/fotos/<FAMILIA>/principal.(webp|jpg|png)`; el script las detecta. Aberturas de aluminio: renders de fábrica sacados del PDF. PVC: sin render todavía (se ve el dibujo de ventana).
- **Fotos de bachas, barandas y mamparas (18/12/2026):** salen del proceso de catálogos, ya limpias y escaladas. Producto sobre fondo blanco: lienzo 1200×857 con el producto centrado. Ambiente: recorte 4:3 de 1200×900 (el recuadro del catálogo es 4:3 con la foto contenida).
- **Recorte del 18/12/2026:** bachas, barandas y mamparas pasaron de 73 a 30 familias y de 3 a 6 modelos por familia (lo demás quedó inactivo en el maestro, no borrado). Las fotos de las familias inactivas siguen en `public/catalogo/fotos/` por si se reactivan.
- **Categoría sin familias publicadas:** su elemento del corte del edificio queda dibujado, sin rótulo ni clic (`PUBLICADAS` en `src/lib/building.ts`), y su paso del recorrido no aparece.
- **Colores:** muestra aproximada en `COLOR_HEX` (`src/content/catalog.ts`) hasta que el maestro tenga una hoja Colores.
- El maestro de prueba todavía no tiene pisos ni puertas, aunque quiénes somos los nombra: revisar cuando se confirme.
