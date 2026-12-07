# Datos del catálogo

- **Fuente:** maestro `TB-modelos-MAESTRO.xlsx` en Google Drive (el enlace no va al repo; está en `CLAUDE.local.md`). Hojas: Familias (una fila por familia) y Modelos (una fila por código TB). Todavía no está confirmado.
- **El repo es público.** El maestro nunca va al repo (`data/*.xlsx` en `.gitignore`). Proveedor, código de proveedor, costo y precio **jamás se publican**.
- **Sincronizar:** bajar el maestro a `data/TB-modelos-MAESTRO.xlsx` y correr `npm run sync:catalogo`. El script (`scripts/sync-catalogo.mjs`) copia solo una lista cerrada de columnas públicas y solo lo activo, y genera:
  - `src/content/catalogo.json`: índice de familias.
  - `public/catalogo/modelos/<FAMILIA>.json`: modelos de cada familia (se cargan al abrir el configurador).
- **Ambiente:** columna "Ambiente" si existe; si no, sale de "Línea" (Cocina/Lavadero → cocinas, Baño → baños, Vestidor → vestidores, Barandas/Escaleras/Vidrio estructural/Puertas → balcones y escaleras).
- **Orden:** columna "Orden" si existe; si no, por categoría (bachas y grifería primero, accesorios al final).
- **Fotos:** `public/catalogo/fotos/<FAMILIA>/principal.(webp|jpg|png)`; el script las detecta.
- **Colores:** muestra aproximada en `COLOR_HEX` (`src/content/catalog.ts`) hasta que el maestro tenga una hoja Colores.
- El maestro de prueba todavía no tiene pisos ni puertas, aunque quiénes somos los nombra: revisar cuando se confirme.
