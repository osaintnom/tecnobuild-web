import type { ReactNode } from 'react';

/**
 * Las 8 fotos de «Un equipo en China y en la Argentina», una por paso, con lo que se dibuja encima. Son de stock, aprobadas
 * (fuentes en docs/sitio.md), con el mismo tratamiento de color. Cada escena usa las coordenadas de su foto (`w` × `h`): los
 * trazos quedan anclados al objeto en cualquier pantalla. `foco` = lo que queda al centro del cuadro; `zoom` = [paneles, celular].
 * `recorte` = lo que está adelante en la foto y tapa los trazos de `atras`. `na` es naranja. Sin palabras ni cifras.
 */
export type Escena = {
  foto: string; w: number; h: number; foco: [number, number]; zoom: [number, number];
  recorte?: string; atras?: ReactNode; adelante?: ReactNode;
};

/** Un trazo que se dibuja; `o` es su turno dentro de la escena. */
const T = ({ d, o = 0, na }: { d: string; o?: number; na?: boolean }) =>
  <path className={na ? 'tr na' : 'tr'} pathLength={1} style={{ '--o': o } as React.CSSProperties} d={d} />;
const C = ({ x, y, r, o = 0 }: { x: number; y: number; r: number; o?: number }) =>
  <circle className="tr na" pathLength={1} style={{ '--o': o } as React.CSSProperties} cx={x} cy={y} r={r} />;

/** Lupa: la misma foto, aumentada de verdad, con su línea hasta el detalle. */
function Lupa({ src, w, h, de, a, r, k }: { src: string; w: number; h: number; de: [number, number]; a: [number, number]; r: number; k: number }) {
  const ang = Math.atan2(a[1] - de[1], a[0] - de[0]), chico = r / k;
  return (
    <>
      <clipPath id="eq-lupa"><circle cx={a[0]} cy={a[1]} r={r} /></clipPath>
      <C x={de[0]} y={de[1]} r={chico} />
      <T na o={1} d={`M${de[0] + Math.cos(ang) * chico} ${de[1] + Math.sin(ang) * chico}L${a[0] - Math.cos(ang) * r} ${a[1] - Math.sin(ang) * r}`} />
      <g className="ap" clipPath="url(#eq-lupa)">
        <image href={src} width={w} height={h} transform={`translate(${a[0] - de[0] * k} ${a[1] - de[1] * k}) scale(${k})`} />
      </g>
      <C o={2} x={a[0]} y={a[1]} r={r} />
    </>
  );
}

export const escenas = (url: (foto: string) => string): Escena[] => [
  // 1 · Contacto directo: en el taller, el perfil que se está trabajando
  {
    foto: 'taller', w: 733, h: 1100, foco: [385, 480], zoom: [1.12, 1.1],
    adelante: <><C x={354} y={478} r={32} /><T na o={1} d="M386 478H470L520 520H733" /></>,
  },
  // 2 · Visita y muestras: la muestra en la mano y su corte bajo la lupa
  {
    foto: 'muestra', w: 733, h: 1100, foco: [400, 370], zoom: [1.1, 1],
    adelante: (
      <>
        <T o={0} d="M424 248L448 232L462 244L528 222L552 204L570 228L596 254L636 300L618 310L646 338L596 354L552 356L532 390L504 354L472 310L456 296Z" />
        <Lupa src={url('muestra')} w={733} h={1100} de={[528, 296]} a={[276, 236]} r={92} k={2.6} />
      </>
    ),
  },
  // 3 · Validación en Shenzhen: se señala el detalle y se da por bueno
  {
    foto: 'revision', w: 1100, h: 734, foco: [650, 285], zoom: [1, 1],
    adelante: (
      <>
        <T o={0} d="M301 452L560 312L595 351L315 521" />
        <C o={1} x={616} y={292} r={56} />
        <T na o={2} d="M650 247L690 196" />
        <C o={3} x={709} y={171} r={31} />
        <T na o={4} d="M695 172L705 182L724 160" />
      </>
    ),
  },
  // 4 · Control contra el plano: la grilla del plano detrás del perfil y las cotas sobre el corte
  {
    foto: 'perfil', w: 1100, h: 734, foco: [597, 330], zoom: [1, 1],
    recorte: '485,259 488,256 550,252 671,245 671,262 734,255 735,305 800,326 850,420 900,734 497,734 502,563 500,390 486,365',
    atras: (
      <g className="fina">
        {[60, 130, 200, 270, 340, 410, 480, 550, 620].map((y) => <T key={y} d={`M250 ${y}H1000`} />)}
        {[300, 370, 440, 510, 580, 650, 720, 790, 860, 930].map((x) => <T key={x} o={1} d={`M${x} 0V734`} />)}
      </g>
    ),
    adelante: (
      <>
        <T na o={1} d="M487 255L500 244L551 249L665 242L667 248L667 262L734 256L736 302L698 303L690 394L640 392L637 396L611 395L611 402L540 404C518 404 505 396 494 384L486 368Z" />
        <T o={2} d="M487 236V180M736 244V180M487 192H736M481 198L493 186M730 198L742 186" />
        <T o={3} d="M470 255H438M478 404H438M450 255V404M444 261L456 249M444 410L456 398" />
      </>
    ),
  },
  // 5 · Envío: el barco cargado y su ruta por el agua
  {
    foto: 'barco', w: 733, h: 1100, foco: [400, 600], zoom: [1.12, 1.05],
    adelante: <><T na o={0} d="M398 842C330 884 180 868 0 872" /><T o={1} d="M398 858C470 900 600 892 733 906" /></>,
  },
  // 6 · Equipo local: Buenos Aires, con la obra marcada detrás del puente
  {
    foto: 'ciudad', w: 880, h: 1100, foco: [470, 610], zoom: [1, 1.05],
    recorte: '440,1006 651,898 753,823 863,736 880,728 880,1100 440,1100',
    atras: (
      <>
        <T na o={0} d="M416 930V477H436V449H546V477H600V930" />
        <g className="fina">{[528, 578, 628, 678, 728, 778, 828].map((y, i) => <T key={y} o={1 + i * 0.25} d={`M416 ${y}H600`} />)}</g>
      </>
    ),
  },
  // 7 · Importación y despacho: el contenedor que ya va sobre el camión, y por dónde sale
  {
    foto: 'puerto', w: 800, h: 561, foco: [330, 300], zoom: [1.12, 1.05],
    adelante: <><T na o={0} d="M208 246H266V276H208Z" /><T na o={1} d="M208 262H130L62 330V561" /></>,
  },
  // 8 · Respaldo durante la obra: la ventana colocada y, en línea de puntos, la de repuesto
  {
    foto: 'fachada', w: 717, h: 1100, foco: [300, 440], zoom: [1, 1.05],
    adelante: (
      <>
        <T na o={0} d="M36 485H321V744H36Z" />
        <path className="ap punteada" d="M40 163H319V426H40Z" />
        <T o={1} d="M36 768H321M36 758V778M321 758V778M344 485V744M334 485H354M334 744H354" />
      </>
    ),
  },
];
