// Productos de cada piso del edificio en 3D (quiénes somos), armados con cajas.
// Siguen al corte de lib/building.ts: mismas categorías del catálogo (data-catg) y mismas posiciones en x.
// Medidas en unidades del corte. x: como en el dibujo (se le resta el borde del muro); b: altura desde el
// piso; z: distancia desde la pared del fondo.
import { BLD_X0 } from '@/lib/building';

type Css = React.CSSProperties & Record<`--${string}`, string | number>;

export interface BoxProps {
  x: number; y: number; z?: number; w: number; h: number; d: number; cls: string; faces?: string;
  /** Giro en el plano del frente (grados), desde el borde izquierdo: pasamanos. */
  rz?: number;
}

/** Caja 3D: un contenedor y sus caras (<i>). La clase da el material. */
export function Box({ x, y, z = 0, w, h, d, cls, faces = 'ft bk lt rt tp bt', rz }: BoxProps) {
  const style: Css = {
    left: x, top: y, width: w, height: h, '--bw': `${w}px`, '--bh': `${h}px`, '--bd': `${d}px`,
    transform: `translateZ(${z}px)${rz ? ` rotateZ(${rz}deg)` : ''}`, ...(rz ? { transformOrigin: '0 50%' } : {}),
  };
  return (
    <b className={`bx ${cls}`} style={style}>
      {faces.split(' ').map((f) => <i key={f} className={f} />)}
    </b>
  );
}

const FACES = 'ft rt tp';

/** Arma las cajas de un piso: P(x, b, w, h, d, cls, desdeElFondo). */
function maker(F: number, D: number) {
  return (x: number, b: number, w: number, h: number, d: number, cls: string, back = 0, faces = FACES): BoxProps => ({
    x: x - BLD_X0, y: F - b - h, z: -D / 2 + back + d / 2, w, h, d, cls, faces,
  });
}

interface Item { catg?: string; boxes: BoxProps[] }

/** Decoración (no es producto): plantas, alfombras, luces, cuadros, revestimientos y electrodomésticos. */
function decor(P: ReturnType<typeof maker>, F: number) {
  return {
    /** Planta en maceta: dos planos cruzados con un dibujo de hojas (plantA: hojas largas; plantB: árbol de interior).
     *  x: centro de la maceta menos 6; b: altura de apoyo (piso o mesada); h: alto del follaje. */
    plant: (x: number, back: number, h = 28, b = 0, v: 'A' | 'B' = h > 30 ? 'B' : 'A') => {
      const H = h + 14, W = H * 0.625;
      return [P(x + 6 - W / 2, b, W, H, W, `plant${v}`, back + 6 - W / 2, 'px pz')];
    },
    rug: (x: number, w: number, d: number, back: number, cls = 'rug') => P(x, 0, w, 1, d, cls, back, 'tp'),
    /** Panel sobre la pared del fondo: cuadro, revestimiento o espejo. Hasta media altura: más arriba lo tapa la losa del piso de arriba. */
    wall: (x: number, b: number, w: number, h: number, cls: string) => P(x, b, w, h, 1, cls, 0.5, 'ft'),
  };
}

/** Productos (y el mobiliario de contexto) de un nivel. F: alto libre del piso; D: profundidad. */
export function sceneItems(n: number, F: number, D: number): Item[] {
  const P = maker(F, D);
  const dc = decor(P, F);
  const it: Item[] = [];
  switch (n) {
    case 0: { // Hall: escalera con pasamanos y puerta de vidrio corrediza
      // Escalones como en el corte: cada uno sube 17 y avanza 28; el último llega a la losa
      it.push({ catg: 'Escaleras', boxes: [...Array.from({ length: 5 }, (_, i) => P(108 + 28 * i, 0, 28, 17 * (i + 1), 62, 'stair', 0)), P(248, 0, 14, 102, 62, 'stair', 0)] });
      it.push({ catg: 'Pasamanos y accesorios', boxes: [
        { ...P(92, 0, 178, 3, 3, 'rail3', 64, 'ft tp rt'), y: 896 - 828, rz: -30.6 },
        ...([[108, 17], [164, 51], [220, 85]] as const).map(([x, b]) => P(x, b, 3, 26, 3, 'rail3', 64, 'ft rt')),
      ] });
      it.push({ catg: 'Herrajes de puertas de vidrio y corredizas', boxes: [
        P(400, 80, 120, 4, 6, 'dark', 0, 'ft tp rt'),
        P(404, 0, 56, 80, 3, 'glass3', 1, 'ft rt'), P(452, 0, 56, 78, 3, 'glass3', 6, 'ft rt'),
        P(414, 80, 6, 6, 8, 'dark', 0), P(494, 80, 6, 6, 8, 'dark', 0),
      ] });
      it.push({ boxes: [P(330, 0, 46, 30, 26, 'cab', 70), P(328, 30, 50, 2, 28, 'wood3', 69)] }); // mostrador de recepción
      it.push({ boxes: [
        dc.wall(296, 32, 64, 26, 'art'), dc.wall(366, 34, 16, 20, 'art2'),
        dc.rug(300, 100, 44, 104, 'rug'), ...dc.plant(536, 24, 34),
      ] });
      break;
    }
    case 1: { // Balcón: adentro, un sillón (la baranda y el deck están afuera, en Building3D)
      it.push({ boxes: [P(100, 0, 80, 14, 36, 'furn', 6), P(100, 14, 80, 20, 8, 'furn', 6), P(100, 14, 8, 8, 36, 'furn', 6), P(172, 14, 8, 8, 36, 'furn', 6)] });
      it.push({ boxes: [P(220, 0, 30, 12, 30, 'wood3', 50)] }); // mesa ratona
      it.push({ boxes: [
        dc.rug(86, 190, 76, 34),
        // Almohadones apoyados en el asiento, contra el respaldo
        P(112, 14, 14, 12, 5, 'cushion', 14), P(150, 14, 14, 12, 5, 'cushion k1', 14),
        // Mesa auxiliar con lámpara de mesa encendida
        P(188, 0, 20, 18, 18, 'wood3', 10), P(196, 18, 4, 8, 4, 'vase', 17), P(190, 26, 16, 10, 16, 'shadeL', 11),
        P(320, 0, 110, 22, 22, 'wood3', 0), P(334, 22, 8, 12, 8, 'vase', 6), P(394, 22, 22, 3, 14, 'book', 4),
        ...dc.plant(470, 22, 34), dc.wall(334, 24, 82, 18, 'art'),
      ] });
      break;
    }
    case 2: { // Cocina: bajo mesada, mesada de acero con bacha y escurridor, grifería y canastos
      it.push({ boxes: [P(152, 0, 266, 30, 42, 'cab', 0)] });
      it.push({ catg: 'Mesadas de acero', boxes: [P(150, 30, 270, 4, 46, 'steel', 0)] });
      it.push({ catg: 'Bachas con escurridor', boxes: [P(224, 33.5, 36, 1, 30, 'sink', 6, 'tp'), P(266, 34, 34, 1, 30, 'drain', 6, 'tp')] });
      it.push({ catg: 'Grifería de cocina', boxes: [P(242, 34, 4, 22, 4, 'chrome', 4, 'ft rt tp'), P(242, 52, 14, 3, 4, 'chrome', 4, 'ft rt tp')] });
      it.push({ catg: 'Canastos bajo mesada', boxes: [P(332, 16, 80, 10, 4, 'wire', 42, 'ft tp'), P(332, 3, 80, 10, 4, 'wire', 42, 'ft tp')] });
      it.push({ boxes: [P(150, 56, 120, 22, 26, 'cab', 0)] }); // alacena de contexto
      it.push({ boxes: [
        dc.wall(150, 34, 270, 22, 'tile'), P(440, 0, 36, 78, 44, 'fridge', 0),
        ...dc.plant(396, 6, 14, 34),
      ] });
      break;
    }
    case 3: { // Cocina: alacenas, columna extraíble y despensero
      it.push({ boxes: [P(152, 0, 200, 30, 42, 'cab', 0), P(150, 30, 204, 4, 46, 'stone', 0)] });
      it.push({ catg: 'Alacenas', boxes: [P(150, 38, 150, 24, 28, 'cab2', 0), P(150, 38, 74, 24, 1, 'door', 28, 'ft'), P(226, 38, 74, 24, 1, 'door', 28, 'ft')] });
      it.push({ catg: 'Columnas y laterales extraíbles', boxes: [P(372, 0, 32, 78, 46, 'cab2', 0), ...[0, 1, 2, 3].map((i) => P(376, 8 + i * 18, 24, 12, 3, 'wire', 46, 'ft tp'))] });
      it.push({ catg: 'Despenseros', boxes: [P(414, 0, 50, 78, 46, 'cab2', 0), ...[0, 1, 2, 3].map((i) => P(420, 8 + i * 18, 38, 12, 3, 'wire', 46, 'ft tp'))] });
      it.push({ boxes: [
        P(476, 0, 36, 78, 44, 'fridge', 0), P(310, 34, 20, 4, 12, 'board', 6), P(190, 34, 12, 3, 12, 'bowl', 8),
      ] });
      break;
    }
    case 4: { // Lavadero y bajo mesada: esquinero, especiero, cestos y pileta de lavar
      it.push({ boxes: [P(152, 0, 166, 30, 42, 'cab', 0), P(150, 30, 170, 4, 46, 'stone', 0)] });
      it.push({ catg: 'Esquineros', boxes: [P(156, 3, 76, 24, 3, 'carousel', 42, 'ft')] });
      it.push({ catg: 'Especieros', boxes: [P(240, 2, 18, 26, 3, 'spice', 42, 'ft tp')] });
      it.push({ catg: 'Cestos de residuos', boxes: [P(268, 0, 20, 22, 22, 'bin', 46), P(292, 0, 20, 22, 22, 'bin', 46)] });
      it.push({ boxes: [
        dc.wall(150, 34, 170, 22, 'tile'), dc.wall(424, 30, 82, 44, 'tile'), P(334, 0, 38, 42, 40, 'washer', 2),
        P(430, 64, 70, 2, 18, 'cab2', 0), P(436, 66, 8, 12, 6, 'bottle', 4), P(448, 66, 8, 9, 6, 'bottle k1', 4), P(478, 66, 14, 8, 10, 'basket', 3),
        P(516, 0, 24, 16, 18, 'basket', 40), ...dc.plant(200, 8, 12, 34),
      ] });
      // Pileta de lavar sobre patas de acero: batea cerámica con borde, cuba honda, grifo cuello de cisne y estante abajo
      it.push({ catg: 'Lavadero', boxes: [
        P(432, 30, 66, 20, 38, 'ceramic', 1), P(430, 48, 70, 3, 42, 'ceramic', 0),
        P(437, 50.6, 56, 1, 28, 'sinkw', 6, 'tp'),
        ...([[434, 4], [494, 4], [434, 34], [494, 34]] as const).map(([x, bk]) => P(x, 0, 2.5, 30, 2.5, 'chrome', bk, 'ft rt')),
        P(434, 9, 63, 2, 33, 'wire', 4, 'ft tp'),
        P(463, 51, 3, 16, 3, 'chrome', 2, 'ft rt tp'), P(463, 64, 3, 3, 12, 'chrome', 2, 'ft rt tp'),
      ] });
      break;
    }
    case 5: { // Baño: vanitory con bacha y grifería, espejo e inodoro
      it.push({ boxes: [
        dc.wall(150, 0, 380, 50, 'tileB'),
        P(248, 40, 44, 26, 2, 'mirror', 1, 'ft rt'), P(470, 0, 22, 14, 30, 'ceramic', 6), P(468, 14, 26, 16, 8, 'ceramic', 0),
        P(350, 0, 90, 24, 42, 'ceramic', 1), P(356, 23.5, 78, 1, 30, 'water', 7, 'tp'), P(392, 24, 4, 12, 4, 'chrome', 2, 'ft rt tp'),
        P(318, 30, 14, 22, 3, 'towel', 1, 'ft rt'), dc.rug(250, 40, 18, 52, 'mat'), ...dc.plant(186, 18, 26),
      ] });
      it.push({ catg: 'Bachas de baño', boxes: [P(238, 22, 64, 18, 40, 'cab2', 0), P(240, 40, 60, 6, 34, 'ceramic', 2), P(250, 45.5, 40, 1, 22, 'sinkw', 8, 'tp')] });
      it.push({ catg: 'Grifería de baño', boxes: [P(268, 46, 4, 12, 4, 'chrome', 4, 'ft rt tp'), P(268, 55, 10, 3, 4, 'chrome', 4, 'ft rt tp')] });
      break;
    }
    case 6: { // Baño: ducha con mampara y herrajes
      it.push({ boxes: [
        dc.wall(220, 4, 84, 76, 'tileB'), P(228, 0, 68, 4, 64, 'ceramic', 0), P(256, 60, 10, 3, 14, 'chrome', 1, 'ft tp'),
        P(330, 46, 34, 2, 3, 'chrome', 1, 'ft tp'), P(334, 26, 26, 20, 3, 'towel k1', 2, 'ft rt'),
        P(390, 0, 54, 14, 20, 'wood3', 12), P(398, 14, 12, 4, 10, 'towel', 16),
        dc.rug(236, 54, 18, 70, 'mat'), ...dc.plant(480, 18, 32),
      ] });
      it.push({ catg: 'Mamparas de baño', boxes: [P(230, 4, 64, 72, 2, 'glass3', 62, 'ft'), P(294, 4, 2, 72, 62, 'glass3', 0, 'rt'), P(230, 74, 66, 2, 64, 'chrome', 0, 'ft tp')] });
      it.push({ catg: 'Herrajes de mampara', boxes: [P(228, 56, 6, 10, 5, 'chrome', 60), P(228, 12, 6, 10, 5, 'chrome', 60)] });
      break;
    }
    case 7: { // Vestidor: barral con ropa, estantes, canastos y cajonera
      const x0 = 150, d = 48;
      const b: BoxProps[] = [P(x0, 0, 300, 78, 2, 'cab2', 0, 'ft'), P(x0, 76, 300, 2, d, 'cab2', 0, 'ft tp'), P(x0, 0, 300, 3, d, 'cab2', 0, 'ft tp')];
      [0, 100, 200, 298].forEach((dx) => b.push(P(x0 + dx, 0, 2, 78, d, 'cab2', 0, 'ft rt')));
      b.push(P(x0 + 6, 62, 90, 2, 2, 'chrome', 24, 'ft tp'));
      ['#C9BFAE', '#8E8D87', '#E7E1D3', '#B5A58C', '#6F7C80', '#D8CFC0'].forEach((c, i) => b.push({ ...P(x0 + 12 + i * 14, 30, 8, 30, 28, 'cloth', 10, 'ft rt'), cls: `cloth k${i}` }));
      for (let y = 14; y < 74; y += 16) b.push(P(x0 + 102, y, 96, 2, d, 'cab2', 0, 'ft tp'));
      b.push(P(x0 + 206, 58, 88, 12, 3, 'wire', d - 3, 'ft tp'), P(x0 + 206, 42, 88, 12, 3, 'wire', d - 3, 'ft tp'));
      for (let y = 4; y < 36; y += 9) b.push(P(x0 + 204, y, 92, 8, 2, 'door', d - 2, 'ft'));
      it.push({ catg: 'Vestidor', boxes: b });
      it.push({ boxes: [
        dc.rug(190, 220, 54, 62, 'rugV'), P(276, 0, 44, 14, 24, 'furn', 84), P(486, 0, 26, 72, 3, 'mirror', 24, 'ft rt'),
        ...dc.plant(100, 24, 32),
      ] });
      break;
    }
  }
  return it;
}
