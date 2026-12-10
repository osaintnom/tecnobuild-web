// Animación de «Agregar a mi cotización», con Web Animations API (corre en el compositor mientras React
// re-renderiza lo agregado). El dato ya está guardado antes de empezar: la animación es decoración.
// 1. el botón se vuelve un tilde que se dibuja (CSS, con data-ok)
// 2. la foto vuela en arco hasta su lugar en la franja (dos capas: X lineal, Y sube frenando y baja acelerando)
// 3. aterriza: aparece la miniatura, el número rueda (CSS) y la franja rebota
// 4. el panel sale de costado; el nuevo entra por CSS al montarse
import { prefersReduced } from '@/lib/motion';

interface Partes {
  dlg: HTMLDialogElement;
  boton: HTMLElement;
  /** Vista previa de la familia (foto o dibujo). */
  origen: HTMLElement | null;
  /** Casillero de destino en la franja; se mide al empezar el vuelo. */
  destino: () => HTMLElement | null;
  franja: HTMLElement | null;
  panel: HTMLElement | null;
  senal: AbortSignal;
  aterrizar: () => void;
}

const esperar = (ms: number, senal: AbortSignal) => new Promise<void>((ok) => {
  if (senal.aborted) return ok();
  const id = setTimeout(ok, ms);
  senal.addEventListener('abort', () => { clearTimeout(id); ok(); }, { once: true });
});
const correr = (a: Animation, senal: AbortSignal) => {
  senal.addEventListener('abort', () => a.cancel(), { once: true });
  return a.finished.then(() => undefined, () => undefined);
};

/** Devuelve true si terminó sin cortarse (cerrar la hoja o tocar el mapa la cortan). */
export async function animarAgregado({ dlg, boton, origen, destino, franja, panel, senal, aterrizar }: Partes): Promise<boolean> {
  boton.dataset.ok = '';
  if (prefersReduced()) {
    // Solo el tilde (sin dibujarse) y el número cambia directo; sin vuelo ni deslizamiento.
    aterrizar();
    await esperar(600, senal);
    return !senal.aborted;
  }
  await esperar(320, senal);
  if (senal.aborted) return false;

  const src = origen?.querySelector('img, svg');
  const dst = destino();
  if (origen && src && dst) {
    // Coordenadas relativas al <dialog> (es position:fixed y puede estar entrando con translate).
    const d = dlg.getBoundingClientRect(), a = origen.getBoundingClientRect(), b = dst.getBoundingClientRect();
    if (a.bottom > d.top + 40 && a.top < d.bottom) { // si la foto quedó fuera de la vista, no hay vuelo
      const lado = Math.min(a.width, a.height, 120);
      const ax = a.left + a.width / 2 - d.left, ay = a.top + a.height / 2 - d.top;
      const dx = b.left + b.width / 2 - d.left - ax, dy = b.top + b.height / 2 - d.top - ay;
      const alto = Math.max(48, Math.min(140, Math.abs(dx) * 0.35 + 40));
      const pico = Math.max(Math.min(0, dy) - alto, 8 - ay + lado / 2); // sin salir por arriba de la hoja
      const fin = b.width / lado;

      const x = document.createElement('div');
      x.className = 'rc-vuelo';
      x.style.cssText = `left:${ax - lado / 2}px;top:${ay - lado / 2}px;width:${lado}px;height:${lado}px`;
      const y = document.createElement('div');
      y.append(src.cloneNode(true)); // misma imagen: ya está decodificada
      x.append(y);
      dlg.append(x); // dentro del dialog: queda en el top layer
      try {
        await Promise.all([
          correr(x.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }],
            { duration: 620, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }), senal),
          correr(y.animate([
            { transform: 'translateY(0) scale(1)', easing: 'cubic-bezier(.2,.7,.4,1)' },
            { transform: `translateY(${pico}px) scale(${(1 + fin) / 2})`, offset: 0.4, easing: 'cubic-bezier(.6,0,.8,.3)' },
            { transform: `translateY(${dy}px) scale(${fin})` },
          ], { duration: 620, fill: 'forwards' }), senal),
        ]);
      } finally { x.remove(); }
      if (senal.aborted) return false;
    }
  }

  aterrizar();
  if (franja) correr(franja.animate(
    [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)', offset: 0.35 }, { transform: 'translateY(0)' }],
    { duration: 360, easing: 'cubic-bezier(.3,1.6,.5,1)' }), senal);
  await esperar(320, senal);
  if (senal.aborted) return false;

  if (panel) await correr(panel.animate(
    [{ transform: 'none', opacity: 1 }, { transform: 'translateX(-56px)', opacity: 0 }],
    { duration: 220, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }), senal);
  return !senal.aborted;
}
