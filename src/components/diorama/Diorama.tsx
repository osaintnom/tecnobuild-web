import { memo, useId } from 'react';
import { Edificio } from '@/components/edificio/Edificio';
import { COS } from '@/components/edificio/iso';
import { V, EDIFICIO, HUECO, BALCON, caras, iso, quad, seg, pts } from './mundo';
import { INICIO, atributos } from './poses';
import './diorama.css';

type Mat = 'alu' | 'madera' | 'gris' | 'claro' | 'oscuro' | 'naranja';

/** Sólido: caja con sus tres caras visibles, en tres tonos de luz según el material. */
function Caja({ p, m = 'gris' }: { p: [number, number, number, number, number, number]; m?: Mat }) {
  const c = caras(...p);
  return (
    <g className={`dm-${m}`}>
      <path className="t" d={c.t} /><path className="l" d={c.l} /><path className="r" d={c.r} />
    </g>
  );
}
/** Matriz para dibujar plano sobre una cara izquierda (u a lo ancho, v hacia arriba), en (x, y, z). */
const enCara = (x: number, y: number, z: number) => `matrix(${COS} .5 0 -1 ${iso(x, y, z).join(' ')})`;

const sombra = (x: number, y: number, rx: number, ry: number, gid: string, z = 0) => {
  const [cx, cy] = iso(x, y, z);
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${gid})`} />;
};

/* ───── La ventana ───── */
const { w, h, d, f } = V;

/** Una hoja corrediza: perfil con espesor y manija. */
function Hoja({ x, y, manija }: { x: number; y: number; manija: number }) {
  const a = 66, al = h - 2 * f, p = 6;
  return (
    <>
      <Caja m="alu" p={[x, y, f, p, 5, al]} />
      <Caja m="alu" p={[x + p, y, f, a - 2 * p, 5, p]} />
      <Caja m="alu" p={[x + p, y, f + al - p, a - 2 * p, 5, p]} />
      <Caja m="alu" p={[x + a - p, y, f, p, 5, al]} />
      <Caja m="naranja" p={[x + manija, y + 5, 40, 3, 3, 18]} />
    </>
  );
}
function Vidrio({ x, y, gid }: { x: number; y: number; gid: string }) {
  const q = (a: number, b: number, c: number, e: number) => quad([a, y, c], [b, y, c], [b, y, e], [a, y, e]);
  return (
    <g className="dm-vidrio">
      <path d={q(x + 4, x + 62, f + 4, h - f - 4)} fill={`url(#${gid})`} />
      <path className="brillo" d={quad([x + 14, y, f + 4], [x + 26, y, f + 4], [x + 50, y, h - f - 4], [x + 38, y, h - f - 4])} />
      <path className="brillo" d={quad([x + 31, y, f + 4], [x + 35, y, f + 4], [x + 59, y, h - f - 4], [x + 55, y, h - f - 4])} />
    </g>
  );
}
function Ventana({ vidrio }: { vidrio: string }) {
  const A = atributos(INICIO);
  return (
    <g data-k="ventana" {...A.ventana}>
      {/* Guías del despiece */}
      <g className="dm-guias" data-k="guias" {...A.guias}>
        {[[0, 0], [w, 0], [w, h], [0, h]].map(([x, z]) => <path key={`${x}-${z}`} d={seg([x, -95, z], [x, 112, z])} />)}
      </g>
      <g data-k="marco" {...A.marco}>
        <Caja m="alu" p={[0, 0, 0, f, d, h]} />
        <Caja m="alu" p={[f, 0, 0, w - 2 * f, d, f]} />
        <Caja m="alu" p={[f, 0, h - f, w - 2 * f, d, f]} />
        <Caja m="alu" p={[w - f, 0, 0, f, d, h]} />
      </g>
      <g data-k="vidrioA" {...A.vidrioA}><Vidrio x={f} y={6} gid={vidrio} /></g>
      <g data-k="hojaA" {...A.hojaA}><Hoja x={f} y={4} manija={57} /></g>
      <g data-k="vidrioB" {...A.vidrioB}><Vidrio x={w - f - 66} y={12} gid={vidrio} /></g>
      <g data-k="hojaB" {...A.hojaB}><Hoja x={w - f - 66} y={10} manija={6} /></g>
      {/* Armada, el travesaño de arriba y la jamba derecha quedan por delante de las hojas */}
      <g data-k="marcoFrente" {...A.marcoFrente}>
        <Caja m="alu" p={[f, 0, h - f, w - 2 * f, d, f]} />
        <Caja m="alu" p={[w - f, 0, 0, f, d, h]} />
      </g>
    </g>
  );
}

/* ───── China: la nave en corte y la línea ───── */
function Persona({ x, y, z = 0, gid, carpeta }: { x: number; y: number; z?: number; gid: string; carpeta?: boolean }) {
  const [hx, hy] = iso(x + 15, y + 9, z + 163);
  return (
    <g>
      {sombra(x + 18, y + 12, 34, 16, gid, z)}
      <Caja m="oscuro" p={[x + 3, y + 3, z, 10, 13, 80]} />
      <Caja m="oscuro" p={[x + 17, y + 3, z, 10, 13, 80]} />
      <Caja m="claro" p={[x - 7, y + 4, z + 82, 7, 11, 58]} />
      <Caja m="claro" p={[x, y, z + 78, 30, 18, 64]} />
      <path className="dm-chaleco" d={quad([x, y + 18, z + 100], [x + 30, y + 18, z + 100], [x + 30, y + 18, z + 107], [x, y + 18, z + 107]) + quad([x + 30, y, z + 100], [x + 30, y + 18, z + 100], [x + 30, y + 18, z + 107], [x + 30, y, z + 107])} />
      <Caja m="claro" p={[x + 30, y + 4, z + 82, 7, 11, 58]} />
      {carpeta && <Caja m="alu" p={[x + 2, y + 24, z + 94, 28, 4, 34]} />}
      <ellipse className="dm-cabeza" cx={hx} cy={hy} rx="10.5" ry="12.5" />
      <path className="dm-casco" d={`M${hx - 13} ${hy - 3}a13 13.5 0 0 1 26 0l3 2.5q-16 5-32 0z`} />
    </g>
  );
}
/** Marco sin hojas esperando en la línea. */
function Bastidor({ x }: { x: number }) {
  return (
    <>
      <Caja m="gris" p={[x, 0, 64, f, 12, h]} />
      <Caja m="gris" p={[x + f, 0, 64, 100, 12, f]} />
      <Caja m="gris" p={[x + f, 0, 64 + h - f, 100, 12, f]} />
      <Caja m="gris" p={[x + 100 + f, 0, 64, f, 12, h]} />
    </>
  );
}

function Nave({ gid }: { gid: string }) {
  const X0 = -330, X1 = 640, Y0 = -230, Y1 = 170, H = 270;
  return (
    <g data-k="nave" {...atributos(INICIO).nave}>
      {/* Solado con canto y borde naranja */}
      <g className="dm-piso">
        <path className="t" d={quad([X0, Y0, 0], [X1 + 90, Y0, 0], [X1 + 90, Y1, 0], [X0, Y1, 0])} />
        <path className="l" d={quad([X0, Y1, -34], [X1 + 90, Y1, -34], [X1 + 90, Y1, 0], [X0, Y1, 0])} />
        <path className="r" d={quad([X1 + 90, Y0, -34], [X1 + 90, Y1, -34], [X1 + 90, Y1, 0], [X1 + 90, Y0, 0])} />
        {[-130, -30, 70].map((y) => <path className="junta" d={seg([X0, y, 0], [X1 + 90, y, 0])} key={y} />)}
      </g>
      <path className="dm-hilo" d={pts([X0, Y1, 0], [X1 + 90, Y1, 0], [X1 + 90, Y0, 0])} />
      {/* Paredes de fondo, cortadas: paños con ventanales y techo en diente de sierra */}
      <g className="dm-pared">
        <path className="r" d={quad([X0, Y0, 0], [X0, Y1 - 120, 0], [X0, Y1 - 120, H - 80], [X0, Y0, H])} />
        <path className="l" d={quad([X0, Y0, 0], [X1, Y0, 0], [X1, Y0, H], [X0, Y0, H])} />
        {[-270, -60, 150, 360].map((x) => (
          <g key={x}>
            <path className="diente" d={quad([x, Y0, H], [x + 210, Y0, H], [x, Y0, H + 80])} />
            <path className="ventanal" d={quad([x + 26, Y0, 150], [x + 170, Y0, 150], [x + 170, Y0, 232], [x + 26, Y0, 232])} />
            {[62, 98, 134].map((dx) => <path className="parante" d={seg([x + dx, Y0, 150], [x + dx, Y0, 232])} key={dx} />)}
          </g>
        ))}
      </g>
      {[-280, -60, 160, 380, 600].map((x) => <Caja m="oscuro" p={[x, Y0, 0, 16, 16, H]} key={x} />)}
      {/* Estantería de perfiles */}
      {[0, 1, 2].map((n) => (
        <g key={n}>
          <Caja m="oscuro" p={[-290, -205, 36 + n * 42, 240, 50, 7]} />
          {[0, 1, 2].map((k) => <Caja m={n === 1 && k === 2 ? 'claro' : 'gris'} p={[-280, -200 + k * 15, 43 + n * 42, 220 - k * 14, 9, 9]} key={k} />)}
        </g>
      ))}
      {/* Prensa / puente sobre la línea */}
      <Caja m="oscuro" p={[190, -90, 0, 22, 22, 200]} />
      <Caja m="gris" p={[176, -90, 200, 50, 150, 22]} />
      <Caja m="oscuro" p={[190, 6, 168, 18, 18, 32]} />
      {sombra(150, 20, 420, 110, gid)}
      {/* Línea de trabajo con rodillos */}
      {[-250, -70, 110, 290].map((x) => <Caja m="oscuro" p={[x, -8, 0, 14, 40, 46]} key={x} />)}
      <Caja m="gris" p={[-270, -14, 46, 590, 52, 8]} />
      {Array.from({ length: 16 }, (_, k) => <Caja m="claro" p={[-262 + k * 36, -8, 54, 10, 40, 10]} key={k} />)}
      <Bastidor x={-240} />
      {/* Mesa de validación */}
      <Caja m="oscuro" p={[372, -20, 0, 12, 12, 54]} />
      <Caja m="oscuro" p={[540, 26, 0, 12, 12, 54]} />
      <Caja m="oscuro" p={[372, 26, 0, 12, 12, 54]} />
      <Caja m="claro" p={[358, -28, 54, 204, 76, 10]} />
      <Persona x={-120} y={80} gid={gid} />
      <Persona x={-58} y={104} gid={gid} carpeta />
    </g>
  );
}

/** Plano en un tablero detrás de la ventana: el mismo alzado, en líneas. Sin medidas ni texto. */
function Plano() {
  return (
    <g data-k="plano" {...atributos(INICIO).plano}>
      <Caja m="oscuro" p={[446, -74, 0, 14, 14, 70]} />
      <Caja m="claro" p={[342, -74, 66, 232, 10, 168]} />
      <g className="dm-plano" transform={enCara(342, -64, 66)}>
        <path className="grilla" d="M26 8v152M58 8v152M90 8v152M122 8v152M154 8v152M186 8v152M8 28h216M8 60h216M8 92h216M8 124h216" />
        <path d="M38 40h150v96H38zM48 50h62v76H48zM116 50h62v76h-62zM38 154h150M38 148v12M188 148v12M208 40v96M202 40h12M202 136h12" />
      </g>
    </g>
  );
}
function Cotas() {
  return (
    <g className="dm-cotas" data-k="cotas" {...atributos(INICIO).cotas}>
      <path pathLength="1" d={seg([380, 40, 66], [530, 40, 66]) + seg([380, 30, 66], [380, 50, 66]) + seg([530, 30, 66], [530, 50, 66])} />
      <path pathLength="1" d={seg([552, 20, 64], [552, 20, 160]) + seg([540, 20, 64], [564, 20, 64]) + seg([540, 20, 160], [564, 20, 160])} />
      <path pathLength="1" d={seg([380, 20, 184], [380, 20, 172]) + seg([380, 20, 178], [530, 20, 178]) + seg([530, 20, 184], [530, 20, 172])} />
    </g>
  );
}
function Escaner() {
  const A = atributos(INICIO);
  return (
    <>
      <g data-k="haz" {...A.haz}>
        <path className="dm-haz" d={quad([0, -12, 64], [0, 38, 64], [0, 38, 214], [0, -12, 214])} />
      </g>
      <g data-k="escaner" {...A.escaner}>
        <Caja m="gris" p={[344, -30, 64, 12, 12, 158]} />
        <Caja m="gris" p={[344, -30, 214, 236, 12, 12]} />
        <Caja m="gris" p={[568, -30, 0, 12, 12, 226]} />
      </g>
    </>
  );
}
function Aprobado() {
  return (
    <g data-k="ok" {...atributos(INICIO).ok}>
      <g transform={enCara(586, 40, 250)}><circle className="dm-ok-canto" r="27" /></g>
      <g transform={enCara(586, 48, 250)}><circle className="dm-ok" r="27" /><path className="dm-tilde" d="M-13 0l9-10 18 19" /></g>
    </g>
  );
}

/* ───── El mar y el barco ───── */
function Mar() {
  const olas = [];
  for (let x = 760; x < 3260; x += 230) for (let y = -380; y < 470; y += 170) {
    const o = ((y + 380) / 170) % 2 ? 110 : 0;
    olas.push(<path key={`${x}-${y}`} d={seg([x + o, y, -34], [x + o + 80, y, -34])} />);
  }
  return (
    <g data-k="mar" {...atributos(INICIO).mar}>
      <path className="dm-mar" d={quad([732, -460, -34], [3330, -460, -34], [3330, 480, -34], [732, 480, -34])} />
      <g className="dm-olas">{olas}</g>
    </g>
  );
}
function Contenedor({ x, y, z, m = 'gris', lx = 210 }: { x: number; y: number; z: number; m?: Mat; lx?: number }) {
  return (
    <>
      <Caja m={m} p={[x, y, z, lx, 74, 104]} />
      {Array.from({ length: 8 }, (_, k) => <path className="dm-nervio" key={k} d={seg([x + 14 + k * (lx - 28) / 7, y + 74, z + 7], [x + 14 + k * (lx - 28) / 7, y + 74, z + 97])} />)}
    </>
  );
}
function Barco({ gid }: { gid: string }) {
  const z = 56;
  return (
    <g data-k="barco" {...atributos(INICIO).barco}>
      {sombra(1310, 60, 560, 150, gid, -34)}
      <g className="dm-casco-barco">
        <path className="l" d={quad([900, 140, z], [1700, 140, z], [1690, 140, -34], [950, 140, -34])} />
        <path className="r" d={quad([1700, 140, z], [1880, -20, z + 14], [1800, -20, -34], [1690, 140, -34])} />
        <path className="t" d={quad([900, -170, z], [1700, -170, z], [1880, -20, z + 14], [1700, 140, z], [900, 140, z])} />
        <path className="franja" d={pts([946, 140, -16], [1692, 140, -16], [1808, -12, -16])} />
      </g>
      {/* Puente en la popa */}
      <Caja m="claro" p={[915, -150, z, 110, 180, 130]} />
      <Caja m="claro" p={[930, -130, z + 130, 80, 140, 60]} />
      <path className="dm-ventanal-barco" d={quad([1010, -115, z + 148], [1010, -5, z + 148], [1010, -5, z + 172], [1010, -115, z + 172])} />
      <Caja m="naranja" p={[945, -90, z + 190, 36, 36, 46]} />
      <Contenedor x={1060} y={-160} z={z} m="claro" />
      <Contenedor x={1280} y={-160} z={z} />
      <Contenedor x={1090} y={-160} z={z + 104} />
      <Contenedor x={1500} y={-160} z={z} lx={170} m="claro" />
      <Contenedor x={1450} y={20} z={z} />
      {/* El contenedor del pedido, abierto de este lado */}
      <Caja m="oscuro" p={[1112, -54, z, 236, 8, 150]} />
      <Caja m="gris" p={[1112, -46, z, 236, 62, 8]} />
    </g>
  );
}
function BarcoFrente() {
  const z = 56;
  return (
    <g data-k="barcoFrente" {...atributos(INICIO).barcoFrente}>
      <Caja m="gris" p={[1112, 16, z, 10, 10, 150]} />
      <Caja m="gris" p={[1338, 16, z, 10, 10, 150]} />
      <Caja m="gris" p={[1112, -54, z + 150, 236, 80, 10]} />
    </g>
  );
}

/* ───── La caja de madera (viaja con la ventana) ───── */
function CajaAtras() {
  return (
    <g data-k="cajaAtras" {...atributos(INICIO).cajaAtras}>
      <Caja m="madera" p={[-12, -12, -12, 174, 10, 122]} />
      <Caja m="madera" p={[-12, -2, -12, 174, 30, 10]} />
      <Caja m="madera" p={[-12, -2, -2, 10, 30, 112]} />
    </g>
  );
}
function CajaFrente() {
  const y = 28;
  return (
    <g data-k="cajaFrente" {...atributos(INICIO).cajaFrente}>
      <path className="dm-diagonal" d={seg([-4, y, -4], [154, y, 102])} />
      <Caja m="madera" p={[-12, y, -12, 174, 7, 17]} />
      <Caja m="madera" p={[-12, y, 93, 174, 7, 17]} />
      <Caja m="madera" p={[-12, y, 5, 17, 7, 88]} />
      <Caja m="madera" p={[145, y, 5, 17, 7, 88]} />
      <Caja m="madera" p={[152, -2, -12, 10, 30, 122]} />
      <Caja m="madera" p={[-12, -12, 110, 174, 47, 8]} />
    </g>
  );
}

/* ───── La Argentina: puerto, obra, camión ───── */
function Obra({ gid }: { gid: string }) {
  const { x, z } = HUECO;
  const q = (m: number) => quad([x - m, 0, z - m], [x + w + m, 0, z - m], [x + w + m, 0, z + h + m], [x - m, 0, z + h + m]);
  return (
    <g data-k="obra" {...atributos(INICIO).obra}>
      <g className="dm-piso">
        <path className="t" d={quad([3230, -900, -3], [4800, -900, -3], [4800, 450, -3], [3230, 450, -3])} />
        <path className="l" d={quad([3230, 450, -37], [4800, 450, -37], [4800, 450, -3], [3230, 450, -3])} />
        <path className="r" d={quad([4800, -900, -37], [4800, 450, -37], [4800, 450, -3], [4800, -900, -3])} />
      </g>
      <path className="dm-hilo" d={pts([3230, 450, -3], [4800, 450, -3], [4800, -900, -3])} />
      <svg {...EDIFICIO}><Edificio detalle /></svg>
      <path className="dm-foco" data-k="foco" {...atributos(INICIO).foco} d={quad([3230, -900, 1500], [4800, -900, 1500], [4800, 450, -3], [3230, 450, -3])} />
      {/* El vano esperando: oscuro, con su contorno en naranja */}
      <g data-k="hueco" {...atributos(INICIO).hueco}>
        <path className="dm-vano" d={q(2)} />
        <path className="dm-vano-jamba" d={quad([x, 0, z], [x + w, 0, z], [x + w - 16, 0, z + 14], [x + 16, 0, z + 14])} />
        <path className="dm-espera" d={q(20)} />
      </g>
      {/* Equipo local */}
      <Persona x={3960} y={330} gid={gid} />
      <Persona x={4030} y={352} gid={gid} carpeta />
      <Persona x={4440} y={190} gid={gid} />
    </g>
  );
}
/** Colocada, la ventana queda encendida: luz cálida detrás del vidrio y su resplandor en la fachada. */
function Luz({ gid }: { gid: string }) {
  const { x, y, z } = HUECO;
  const [cx, cy] = iso(x + w / 2, 0, z + h / 2);
  return (
    <g data-k="luz" {...atributos(INICIO).luz}>
      <ellipse cx={cx} cy={cy} rx="190" ry="170" fill={`url(#${gid})`} />
      <path className="dm-luz" d={quad([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h])} />
    </g>
  );
}
function Rueda({ x, y }: { x: number; y: number }) {
  return (
    <>
      <g transform={enCara(x, y - 14, 30)}><circle className="dm-goma-canto" r="32" /></g>
      <g transform={enCara(x, y, 30)}><circle className="dm-goma" r="32" /><circle className="dm-llanta" r="13" /></g>
    </>
  );
}
function Camion({ gid }: { gid: string }) {
  return (
    <g data-k="camion" {...atributos(INICIO).camion}>
      {sombra(190, 60, 300, 90, gid)}
      <Caja m="oscuro" p={[0, 10, 34, 420, 90, 18]} />
      <Caja m="gris" p={[0, 0, 52, 290, 110, 16]} />
      <Caja m="naranja" p={[302, 0, 52, 108, 110, 118]} />
      <path className="dm-ventanal-barco" d={quad([411, 12, 108], [411, 98, 108], [411, 98, 156], [411, 12, 156])} />
      <path className="dm-ventanal-barco" d={quad([322, 111, 108], [392, 111, 108], [392, 111, 156], [322, 111, 156])} />
      <Rueda x={60} y={116} /><Rueda x={150} y={116} /><Rueda x={350} y={116} />
    </g>
  );
}
function Grua() {
  const A = atributos(INICIO);
  return (
    <g data-k="grua" {...A.grua}>
      <path className="dm-brazo-canto" data-k="gruaBrazo" {...A.gruaBrazo} />
      <path className="dm-cable" data-k="gruaCables" {...A.gruaCables} />
    </g>
  );
}
/** Pieza de repuesto: una hoja de más, al lado de la ventana, en el balcón. */
function Repuesto({ vidrio }: { vidrio: string }) {
  const { x, y, z } = BALCON;
  return (
    <g data-k="repuesto" {...atributos(INICIO).repuesto}>
      <Caja m="madera" p={[x, y, z, 92, 36, 9]} />
      <g transform={`translate(${iso(x + 10, y + 12, z - 1).join(' ')})`}>
        <Vidrio x={0} y={6} gid={vidrio} /><Hoja x={0} y={4} manija={57} />
      </g>
      <path className="dm-marca" d={quad([x - 10, y + 30, z - 4], [x + 98, y + 30, z - 4], [x + 98, y + 30, z + 100], [x - 10, y + 30, z + 100])} />
    </g>
  );
}

/**
 * China y la Argentina en isométrica, el mismo mundo que el edificio: una sola ventana de aluminio viaja de la nave a la obra
 * y la cámara la sigue. Acá solo se dibuja; los estados de cada paso están en poses.ts. Lo mueve DioramaVivo.tsx.
 */
export const Diorama = memo(function Diorama() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gid = `dm-sombra-${uid}`, vidrio = `dm-vidrio-${uid}`, luz = `dm-luz-${uid}`;
  return (
    <svg className="dm" viewBox="0 0 400 310" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gid}>
          <stop offset="0" stopColor="#000" stopOpacity=".55" /><stop offset=".6" stopColor="#000" stopOpacity=".24" /><stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={luz}>
          <stop offset="0" stopColor="#FFC978" stopOpacity=".5" /><stop offset="1" stopColor="#FFC978" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={vidrio} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--eg-b1)' }} /><stop offset=".5" style={{ stopColor: 'var(--eg-v3)', stopOpacity: .45 }} /><stop offset="1" style={{ stopColor: 'var(--eg-b2)' }} />
        </linearGradient>
      </defs>
      <g data-k="cam" {...atributos(INICIO).cam}>
        <Mar />
        <Nave gid={gid} />
        <Plano />
        <Barco gid={gid} />
        <Obra gid={gid} />
        <Luz gid={luz} />
        <Camion gid={gid} />
        <Repuesto vidrio={vidrio} />
        <CajaAtras />
        <Ventana vidrio={vidrio} />
        <CajaFrente />
        <BarcoFrente />
        <Escaner />
        <Cotas />
        <Aprobado />
        <Grua />
      </g>
    </svg>
  );
});
