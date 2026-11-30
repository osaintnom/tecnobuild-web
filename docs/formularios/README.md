# Formularios del sitio

Los dos formularios (Contacto en quiénes somos y «Pedí tu cotización» en el catálogo) se envían a un
script de Google Apps Script que:

1. guarda cada consulta como una fila en la hoja **Consultas** de una planilla de Google, y
2. manda un aviso a **facundo@tecno.build** con todos los datos.

Campos que llegan: tipo (Contacto o Cotización), nombre, teléfono o WhatsApp, empresa, pisos de la obra,
link del proyecto, ubicación, tamaño, ambientes, modelos con su código TB (y la nota del cliente), mensaje,
idioma y página. Un campo trampa invisible descarta los envíos de bots.

## Publicar el script (una sola vez)

1. Crear una planilla de Google nueva, por ejemplo «TECNO.BUILD · Consultas web».
2. En la planilla: **Extensiones → Apps Script**. Borrar lo que haya y pegar `apps-script.gs`. Guardar.
3. **Implementar → Nueva implementación** → tipo **Aplicación web**:
   - Descripción: `Formularios del sitio`
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. **Implementar**. Google pide autorizar el script (planilla y mail): aceptar con la misma cuenta.
5. Copiar la **URL de la aplicación web** (termina en `/exec`) y ponerla en `FORMS_ENDPOINT`
   (`src/content/site.ts`). Al publicar el sitio, el aviso de «versión de prueba» desaparece solo.

Los avisos salen desde la cuenta que publicó el script. La URL es pública por diseño (el sitio la llama
desde el navegador): no da acceso a la planilla, solo permite agregar filas.

## Cambiar algo después

- Otro mail de destino: cambiar `DESTINO` en el script.
- Después de editar el script: **Implementar → Gestionar implementaciones → editar → Versión: nueva**.
  Así la URL no cambia. Una implementación nueva genera otra URL y hay que actualizar `FORMS_ENDPOINT`.
