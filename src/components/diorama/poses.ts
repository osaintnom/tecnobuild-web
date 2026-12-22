import { iso, HUECO } from './mundo';

/** Estado del diorama en cada paso: cámara (centro cx, cy, cz y ancho visible vw), ventana (wx, wy, wz) y lo que la rodea (0 a 1). */
export type Pose = {
  cx: number; cy: number; cz: number; vw: number;
  wx: number; wy: number; wz: number;
  explota: number; escaner: number; barre: number; ok: number; plano: number; cotas: number;
  caja: number; barco: number; camion: number; grua: number; hueco: number; luces: number; repuesto: number;
  /** Cuánto se oscurece la fachada para que resalte la ventana. */
  foco: number;
};

const base: Pose = {
  cx: 40, cy: -20, cz: 140, vw: 560, wx: 0, wy: 0, wz: 64,
  explota: 0, escaner: 0, barre: 0, ok: 0, plano: 0, cotas: 0,
  caja: 0, barco: 0, camion: 0, grua: 0, hueco: 1, luces: 0, repuesto: 0, foco: 0,
};
const de = (desde: Pose, cambios: Partial<Pose>): Pose => ({ ...desde, ...cambios });

const contacto = base;
const muestras = de(contacto, { cx: 70, cy: -10, cz: 200, vw: 450, wz: 150, explota: 1 });
const validacion = de(base, { cx: 458, cy: -10, cz: 154, vw: 450, wx: 380, escaner: 1, barre: 1, ok: 1 });
const control = de(validacion, { cy: -10, cz: 130, vw: 390, escaner: 0, ok: 0, plano: 1, cotas: 1 });
const envio = de(base, { cx: 1240, cy: -20, cz: 175, vw: 830, wx: 1150, wy: -10, wz: 76, caja: 1 });
const equipo = de(envio, { cx: 4120, cy: 120, cz: 330, vw: 1240, wx: 2550, barco: 1400 });
const despacho = de(equipo, { cx: 4180, cy: 150, cz: 235, vw: 880, foco: .5, wx: 4200, wy: 200, wz: 300, caja: 0, camion: 1, grua: 1 });
const respaldo = de(despacho, { cx: 4120, cy: 10, cz: 520, vw: 540, foco: .45, wy: HUECO.y, wz: HUECO.z, grua: 0, hueco: 0, luces: 1, repuesto: 1 });

export const POSES = [contacto, muestras, validacion, control, envio, equipo, despacho, respaldo];
/** Con lo que se dibuja la primera vez, antes de animar. */
export const INICIO = contacto;

/** El camión: de dónde sale, dónde frena y por qué carril va. */
export const CAMION = { desde: 3420, hasta: 4000, y: 250 };
/** Dónde apoya la ventana sobre la caja del camión (desde su esquina). */
export const CARGA = { x: 90, y: 40, z: 82 };

const VISTA = { w: 400, h: 310 };
const mover = (x: number, y: number, z: number) => { const [a, b] = iso(x, y, z); return `translate(${a} ${b})`; };

/** Atributos de cada pieza móvil (por su data-k) para un estado: los usa el dibujo al renderizar y la animación al moverlo. */
export function atributos(s: Pose): Record<string, Record<string, string | number>> {
  const k = VISTA.w / s.vw;
  const [px, py] = iso(s.cx, s.cy, s.cz);
  const ventana = mover(s.wx, s.wy, s.wz);
  const armada = s.explota < 0.02 ? 1 : 0;
  // Grúa del camión: de la caja a la punta, encima de la ventana.
  const base = iso(s.wx - 140, 305, 68), codo = iso(s.wx - 90, 230, s.wz + 250), punta = iso(s.wx + 75, s.wy + 10, s.wz + 215);
  const a = iso(s.wx + 8, s.wy + 10, s.wz + 96), b = iso(s.wx + 142, s.wy + 10, s.wz + 96);
  const barco = mover(s.barco, 0, 0);
  const camion = mover(CAMION.desde + (CAMION.hasta - CAMION.desde) * s.camion, CAMION.y, 0);
  const ver = (desde: number, hasta: number) => ({ display: px + s.vw * 1.25 > desde && px - s.vw * 1.25 < hasta ? 'inline' : 'none' });
  const t = (y: number) => mover(0, y * s.explota, 0);
  return {
    cam: { transform: `translate(${(VISTA.w / 2 - px * k).toFixed(2)} ${(VISTA.h / 2 - py * k).toFixed(2)}) scale(${k.toFixed(4)})` },
    ventana: { transform: ventana },
    cajaAtras: { transform: ventana, opacity: s.caja },
    cajaFrente: { transform: ventana, opacity: s.caja },
    marco: { transform: t(-105) }, vidrioA: { transform: t(-45) }, hojaA: { transform: t(-12) }, vidrioB: { transform: t(52) }, hojaB: { transform: t(100) },
    marcoFrente: { opacity: armada },
    guias: { opacity: s.explota * s.explota },
    escaner: { opacity: s.escaner },
    haz: { transform: mover(362 + 186 * s.barre, 0, 0), opacity: s.escaner },
    ok: { opacity: s.ok },
    plano: { opacity: s.plano },
    cotas: { opacity: Math.min(1, s.cotas * 3) },
    barco: { transform: barco }, barcoFrente: { transform: barco },
    camion: { transform: camion },
    grua: { opacity: s.grua },
    gruaBrazo: { d: `M${base}L${codo}L${punta}` },
    gruaCables: { d: `M${a}L${punta}L${b}` },
    hueco: { opacity: s.hueco },
    repuesto: { opacity: s.repuesto },
    foco: { opacity: s.foco },
    luz: { opacity: s.luces },
    // Lo que queda fuera de cámara no se dibuja: menos trabajo por cuadro en el celular.
    nave: ver(-433, 831), mar: ver(218, 3283), obra: ver(2407, 9999),
  };
}
