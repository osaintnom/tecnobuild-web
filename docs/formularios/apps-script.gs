/**
 * TECNO.BUILD — recepción de los formularios del sitio (contacto y cotización).
 *
 * Va pegado en el editor de Apps Script de una planilla de Google (Extensiones → Apps Script)
 * y se publica como "Aplicación web". Cada consulta queda como una fila en la hoja "Consultas"
 * y llega un aviso por mail. Instrucciones en docs/formularios/README.md.
 *
 * El sitio manda un JSON como texto (sin encabezados especiales, para evitar la consulta previa de CORS).
 */

const DESTINO = 'facundo@tecno.build';
const HOJA = 'Consultas';

// Columnas de la planilla: [título, clave que manda el sitio]
const COLUMNAS = [
  ['Fecha', null],
  ['Tipo', 'tipo'],
  ['Nombre', 'nombre'],
  ['Teléfono o WhatsApp', 'tel'],
  ['Empresa', 'empresa'],
  ['Pisos de la obra', 'pisos'],
  ['Link del proyecto', 'link'],
  ['Ubicación de la obra', 'ubic'],
  ['Tamaño aproximado', 'tam'],
  ['Ambientes', 'ambientes'],
  ['Modelos (códigos TB)', 'modelos'],
  ['Mensaje', 'msg'],
  ['Idioma', 'idioma'],
  ['Página', 'pagina'],
];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Campo trampa: las personas no lo ven; si viene lleno, es un bot. Se responde "ok" y no se guarda.
    if (d._hp) return respuesta({ ok: true });
    if (!limpio(d.nombre) || !limpio(d.tel)) return respuesta({ ok: false, error: 'faltan datos' });

    const hoja = hojaConsultas();
    const fila = COLUMNAS.map(([, clave]) => (clave ? celda(d[clave]) : new Date()));
    hoja.appendRow(fila);

    MailApp.sendEmail({
      to: DESTINO,
      subject: `TECNO.BUILD · ${limpio(d.tipo) || 'Consulta'} de ${limpio(d.nombre)}${limpio(d.empresa) ? ' (' + limpio(d.empresa) + ')' : ''}`,
      body: COLUMNAS.filter(([, clave]) => clave && limpio(d[clave]))
        .map(([titulo, clave]) => `${titulo}: ${limpio(d[clave])}`)
        .join('\n') + `\n\nPlanilla: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`,
    });

    return respuesta({ ok: true });
  } catch (err) {
    console.error(err);
    return respuesta({ ok: false });
  }
}

/** Para probar que la aplicación web responde (abrir la URL en el navegador). */
function doGet() {
  return respuesta({ ok: true, servicio: 'formularios TECNO.BUILD' });
}

function hojaConsultas() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS.map(([titulo]) => titulo));
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
  }
  return hoja;
}

/** Texto recortado, sin espacios de más. */
function limpio(v) {
  return String(v == null ? '' : v).trim().slice(0, 3000);
}

/** Valor para la planilla: un texto que empieza con = + - @ se guarda como texto, nunca como fórmula. */
function celda(v) {
  const s = limpio(v);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
