# Tareas de mejora del sitio

Salen de la revisión del 09/12/2026 (post-mortem de https://tecno.build/). Ordenadas por impacto. **Depende de** = qué hace falta de TECNO.BUILD antes de programar; si dice «nada», se puede hacer ya.

## 1. Críticas: confianza y venta

| # | Tarea | Por qué | Depende de |
|---|---|---|---|
| 1.1 | **Nueva promesa:** cambiar el rótulo del hero, `homeDesc`, `llms.txt`, el diagrama «Un solo responsable» y `CLAUDE.md` según `docs/oferta.md`. Propuesta de rubros: Cocinas · Baños · Pisos y revestimientos · Barandas · Cerramientos · + Más. | El sitio promete pisos y puertas, y el catálogo no los tiene; barandas y herrajes, que sí tiene, no aparecen. | Confirmar puertas y aprobar el texto. |
| 1.2 | **Lo que no está en el catálogo, «a pedido»:** una tarjeta por rubro sin familias (pisos, cerramientos, muebles) que lleve al formulario con el rubro precargado. | Hoy quien busca pisos llega al catálogo y no encuentra nada. | Aprobar el texto. |
| 1.3 | **Sacar «Datos de prueba»:** confirmar el maestro. Mientras tanto, sacar las 242 fichas de familia del sitemap (o marcarlas `noindex`). | El destino del botón principal dice que no está confirmado, y Google indexa códigos que pueden cambiar. | Maestro confirmado (para sacar el aviso); nada (para el sitemap). |
| 1.4 | **Clientes:** título en singular mientras haya una sola empresa; sacar «están muy conformes» (es un testimonio); pasar los textos de `Clients.tsx` a `es.tsx`/`en.tsx`. | Plural con una tarjeta resta; `CLAUDE.md` prohíbe testimonios y exige i18n. | Nada. |
| 1.5 | **Seguimiento y plazos:** confirmar si existe el aviso al cliente por etapa y el «plan de entrega». Si no, suavizar el recorrido y la tabla («te contamos en qué etapa está», sin estados). | Promete un sistema que puede no existir. | Confirmar cómo se avisa hoy. |
| 1.6 | **Fotos del catálogo:** confirmar derechos de uso; unificar estilo (fondo, encuadre); recomprimir las de baja calidad. | Estilos mezclados, compresión visible, 20 MB. | Confirmar derechos; nada para recomprimir. |

## 2. Conversión y operación

| # | Tarea | Por qué | Depende de |
|---|---|---|---|
| 2.1 | **Google Analytics 4:** el código ya está (`GA_ID` en `src/content/site.ts`, eventos en `docs/sitio.md`). Falta crear la propiedad GA4 y pegar el ID. Marcar `generate_lead` como evento clave. | Sin datos no se puede medir nada. | Crear la cuenta y pasar el ID `G-…`. |
| 2.2 | **Política de privacidad** (Ley 25.326): página en ES/EN, enlazada desde el pie y desde los formularios. Que mencione Google Analytics y la planilla de consultas. | Los formularios piden datos personales y ahora hay cookies de Analytics. | Razón social y responsable de los datos. |
| 2.3 | **Mail clickeable:** `mailto:` además de «Copiar mail»; WhatsApp con un mensaje precargado. | Hoy el mail solo se copia. | Nada. |
| 2.4 | **Formularios más robustos:** en el script, mandar el mail sin cortar si falla (la fila ya está guardada) y responder `ok`; aviso a una segunda casilla; límite simple de envíos por minuto. | Si se agota la cuota de mails, la persona ve un error aunque la consulta se guardó, y la vuelve a mandar. | Segunda casilla (opcional). |
| 2.5 | **Página 404 con la marca**, en ES y EN, con links a quiénes somos y al catálogo. | Hoy es la de Next, en inglés. | Nada. |

## 3. Diseño en desktop

| # | Tarea | Depende de |
|---|---|---|
| 3.1 | Hero: subir el tamaño y el contraste del rótulo de rubros (es lo que venden y hoy es lo más chico). | Nada. |
| 3.2 | Sacar los espacios muertos: después de las oficinas, antes del recorrido. Alinear «Llegamos a tu obra» y el título del recorrido horizontal a la grilla. | Nada. |
| 3.3 | Oficinas: mostrarlas una vez en el cuerpo y una en el pie; la línea del hero suma Miami o desaparece. | Nada. |
| 3.4 | Índice lateral: que no se pise con el texto del recorrido; nombre del capítulo visible al pasar el mouse; área de clic más grande. | Nada. |
| 3.5 | Encabezado: «Ver catálogo» no debe verse deshabilitado en la transición de carbón a hueso. | Nada. |
| 3.6 | Que el edificio de la portada y el del catálogo se parezcan (o explicar en la portada que en el catálogo es un corte). | Decidir cuál queda. |

## 4. Catálogo y configurador

| # | Tarea | Depende de |
|---|---|---|
| 4.1 | Grilla de 3 columnas en pantallas anchas. | Nada. |
| 4.2 | Nombre de cada color al pasar el mouse y para lectores de pantalla. | Hoja Colores (por ahora, nombres aproximados). |
| 4.3 | «Configurar y agregar» como botón real; la tarjeta sigue siendo link a la ficha. | Nada. |
| 4.4 | Medidas con unidad («355 × 410 mm») en el configurador. | Nada. |
| 4.5 | Fichas en inglés: traducir medidas y detalles, o no indexarlas hasta tenerlos. | Traducciones (pendiente de `CLAUDE.md`). |

## 5. Mobile

| # | Tarea | Depende de |
|---|---|---|
| 5.1 | Un puente al catálogo donde estaba el edificio (que en mobile no se muestra): título corto, una foto y el botón. | Nada. |
| 5.2 | Edificio del catálogo: botones de ambiente como filtro principal; la miniatura como apoyo. | Nada. |
| 5.3 | Texto visible en el contador de «Tu selección». | Nada. |

## 6. Proceso

| # | Tarea | Depende de |
|---|---|---|
| 6.1 | Sumar ESLint y un control de accesibilidad automático al `lint`. | Nada. |
| 6.2 | Priorizar contenido (oferta, fotos de obra, maestro) antes que ajustes de animación. | Acuerdo del equipo. |
| 6.3 | Revisar Analytics al mes de instalado: visitas, aperturas del configurador, modelos agregados y consultas. | 2.1. |
