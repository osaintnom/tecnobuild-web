import type { ReactNode } from 'react';

/**
 * Las 8 fotos de «Un equipo en China y en la Argentina», una por paso, con lo que se dibuja encima. Son de stock, aprobadas,
 * salvo la planta de Perfect Display (fuentes en docs/sitio.md), con el mismo tratamiento de color. Cada escena usa las coordenadas de su foto (`w` × `h`): los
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

/** Punto lleno: el extremo de una línea que señala. */
const P = ({ x, y }: { x: number; y: number }) => <circle className="ap pto" cx={x} cy={y} r={5} />;

/** Marcas de regla: `n` rayitas parejas entre dos puntos, de largo `l` hacia un costado; una más larga cada cinco. */
const regla = (x1: number, y1: number, x2: number, y2: number, n: number, l: number) => {
  const dx = x2 - x1, dy = y2 - y1, m = Math.hypot(dx, dy);
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = x1 + (dx * i) / n, y = y1 + (dy * i) / n, k = i % 5 ? l * 0.55 : l;
    return `M${x.toFixed(1)} ${y.toFixed(1)}l${((-dy / m) * k).toFixed(1)} ${((dx / m) * k).toFixed(1)}`;
  }).join('');
};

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
    adelante: (
      <>
        <C x={354} y={478} r={32} /><T na o={1} d="M386 478H470L520 520H733" /><P x={470} y={478} />
        <g className="fina">
          <T o={1} d="M344 250L354 446M354 510V560M302 478H322" />
          <T o={2} d="M352 742L532 330" /><T o={3} d={regla(352, 742, 532, 330, 20, -16)} />
        </g>
      </>
    ),
  },
  // 2 · Visita y muestras: la muestra en la mano y su corte bajo la lupa
  {
    foto: 'muestra', w: 733, h: 1100, foco: [400, 370], zoom: [1.1, 1],
    adelante: (
      <>
        <T o={0} d="M424 248L448 232L462 244L528 222L552 204L570 228L596 254L636 300L618 310L646 338L596 354L552 356L532 390L504 354L472 310L456 296Z" />
        <T o={2} d="M403 264L511 406M395 270L411 258M503 412L519 400" />
        <g className="fina">
          <T o={3} d="M430 172L560 118M456 164L560 118M482 158L560 118M560 118H640" />
          <T o={3} d={regla(403, 264, 511, 406, 10, 12)} />
        </g>
        <P x={560} y={118} />
        <Lupa src={url('muestra')} w={733} h={1100} de={[528, 296]} a={[276, 236]} r={92} k={2.6} />
      </>
    ),
  },
  // 3 · Validación en Shenzhen: la planta de Perfect Display (foto que pasó el usuario), ubicada y con el control hecho
  {
    foto: 'fabrica', w: 1000, h: 750, foco: [400, 330], zoom: [1, 1],
    adelante: (
      <>
        <T na o={0} d="M55 374L376 166Q386 162 396 167L880 446" />
        <T na o={1} d="M393 261L461 291V326L393 300Z" />
        <T na o={2} d="M461 291L520 178V128" />
        <C o={3} x={520} y={100} r={28} />
        <T na o={4} d="M507 101L516 110L534 90" />
        <g className="fina">
          <T o={1} d="M382 170V645" />
          <T o={2} d="M40 462L372 312Q380 309 388 312L880 478M34 512L372 393Q380 390 388 393L880 540M28 566L372 487Q380 484 388 487L880 592" />
          <T o={3} d="M212 262V600M206 262H218M206 600H218" /><T o={3} d={regla(212, 262, 212, 600, 20, 10)} />
        </g>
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
        <g className="fina">
          <T o={3} d="M487 164V152M551 164V152M665 164V152M736 164V152M487 158H736" />
          <T o={3} d="M400 306H340M400 340H340M400 372H340M340 306V372M340 339H300" />
          <T o={3} d="M604 296V282M604 372V386M566 334H552M642 334H656" />
        </g>
        <C o={3} x={604} y={334} r={36} /><P x={300} y={339} />
        <T o={3} d="M470 255H438M478 404H438M450 255V404M444 261L456 249M444 410L456 398" />
      </>
    ),
  },
  // 5 · Envío: el barco cargado y su ruta por el agua
  {
    foto: 'barco', w: 733, h: 1100, foco: [400, 600], zoom: [1.12, 1.05],
    adelante: (
      <>
        <T na o={0} d="M398 842C330 884 180 868 0 872" /><T o={1} d="M398 858C470 900 600 892 733 906" />
        <T na o={1} d="M222 548H582V624H222Z" />
        <g className="fina">
          <T o={2} d="M222 573H582M222 598H582" />
          <T o={2} d={Array.from({ length: 11 }, (_, i) => `M${252 + i * 30} 548V624`).join('')} />
          <T o={3} d="M208 700V842M202 700H214M202 842H214M592 548L640 500H733" />
        </g>
        <P x={592} y={548} />
      </>
    ),
  },
  // 6 · Equipo local: Buenos Aires, con la obra marcada detrás del puente
  {
    foto: 'ciudad', w: 880, h: 1100, foco: [470, 610], zoom: [1, 1.05],
    recorte: '440,1006 651,898 753,823 863,736 880,728 880,1100 440,1100',
    atras: (
      <>
        <T na o={0} d="M416 930V477H436V449H546V477H600V930" />
        {/* La ventana que sube con la grúa */}
        <T na o={2} d="M500 296V398M484 398H516V432H484ZM500 398V432" />
        <g className="fina">
          <T o={1} d="M178 912V428H200V386H308V428H372V905" />
          <T o={2} d={[478, 528, 578, 628, 678, 728, 778, 828, 878].map((y) => `M178 ${y}H372`).join('')} />
          <T o={3} d="M640 477V930M632 477H648M632 930H648M285 268H630M285 262V274M630 262V274" />
          <T o={3} d={regla(640, 477, 640, 930, 9, 10)} />
        </g>
        <g className="fina">{[528, 578, 628, 678, 728, 778, 828].map((y, i) => <T key={y} o={1 + i * 0.25} d={`M416 ${y}H600`} />)}</g>
      </>
    ),
  },
  // 7 · Importación y despacho: el contenedor que ya va sobre el camión, y por dónde sale
  {
    foto: 'puerto', w: 800, h: 561, foco: [330, 300], zoom: [1.12, 1.05],
    adelante: (
      <>
        <T na o={0} d="M208 246H266V276H208Z" /><T na o={1} d="M208 262H130L62 330V561" />
        <C o={2} x={237} y={204} r={17} /><T na o={3} d="M229 205L235 211L246 198M237 221V246" />
        <g className="fina">
          <T o={1} d="M440 172L716 150M446 172L476 396M716 150L734 262M452 196L712 172" />
          <T o={2} d="M160 322L196 316L212 384L170 390ZM205 320L262 306L300 372L232 388ZM262 306L318 300L364 366L300 372Z" />
          <T o={3} d="M74 340V561" /><T o={3} d={regla(62, 340, 62, 560, 11, 12)} />
        </g>
        <P x={130} y={262} />
      </>
    ),
  },
  // 8 · Respaldo durante la obra: la ventana colocada y, en línea de puntos, la de repuesto
  {
    foto: 'fachada', w: 717, h: 1100, foco: [300, 440], zoom: [1, 1.05],
    adelante: (
      <>
        <T na o={0} d="M36 485H321V744H36Z" />
        <path className="ap punteada" d="M40 163H319V426H40Z" />
        <T na o={2} d="M110 614H176M162 602L176 614L162 626" />
        <g className="fina">
          <T o={1} d="M66 512H296V718H66ZM188 512V718" /><T o={2} d="M80 700L170 530M206 700L282 530" />
          <T o={2} d="M468 240L572 345V580L468 478ZM468 548L572 655V862L468 778ZM588 392L676 478V690L588 602Z" />
          <T o={3} d={regla(36, 768, 321, 768, 20, 14)} />
        </g>
        <T o={1} d="M36 768H321M36 758V778M321 758V778M344 485V744M334 485H354M334 744H354" />
      </>
    ),
  },
];
