import { FORMS_ENDPOINT } from '@/content/site';

// Envío de los formularios a Google Apps Script (planilla + aviso por mail). Ver docs/formularios/.

/** true cuando hay un destino configurado; si no, los formularios siguen en modo de prueba. */
export const formsEnabled = FORMS_ENDPOINT !== null;

/**
 * Manda una consulta. El cuerpo va como texto (JSON) para que el navegador no haga una consulta previa (CORS):
 * Apps Script lo lee de e.postData.contents. Lanza un error si el envío falla.
 */
export async function sendForm(data: Record<string, string>): Promise<void> {
  if (!FORMS_ENDPOINT) return;
  const res = await fetch(FORMS_ENDPOINT, { method: 'POST', body: JSON.stringify(data) });
  const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !json?.ok) throw new Error('No se pudo enviar el formulario');
}

/** Valor de un campo del formulario, sin espacios en los bordes. */
export const fieldValue = (form: HTMLFormElement | null, name: string) =>
  ((form?.elements.namedItem(name) as HTMLInputElement | null)?.value ?? '').trim();
