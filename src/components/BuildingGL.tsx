'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BLD_W, FLOORS, levelBox } from '@/lib/building';
import { sceneItems, type BoxProps } from './Building3DScenes';

// El edificio de quiénes somos en WebGL (Three.js + React Three Fiber): luz, sombras y materiales.
// Usa las mismas escenas que la versión en CSS (Building3DScenes.tsx), así cada producto sigue
// siendo una categoría del catálogo. Se carga solo en desktop y cuando la sección está cerca.

/** Medidas en unidades del corte; S las pasa a unidades de la escena. */
const W = BLD_W, D = 170, SLAB = 8, COL = 12, TOP = 110, BOTTOM = 938, H = BOTTOM - TOP, S = 0.01;
const LEVELS = 9;

/** Lo que maneja el scroll desde afuera: pisos armados (k) y giro del edificio (ry, en grados). */
export interface BuildingCtrl { k: number; ry: number; invalidate?: () => void }

interface Props {
  ctrl: React.RefObject<BuildingCtrl>;
  /** Rótulo de cada nivel (PB, P1… AZ). */
  names: string[];
  onHover: (catg: string | null, x: number, y: number) => void;
  /** Producto tocado (su categoría) o null: fuera de los productos. */
  onPick: (catg: string | null) => void;
}

/* ---------- Texturas dibujadas en el navegador (sin archivos ni red) ---------- */

function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  return t;
}

/** Baldosas: fondo con leve variación y juntas. */
const tiles = (base: string, joint: string, n: number, vary = 6) => canvasTex(512, (g, s) => {
  const step = s / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = (Math.random() - 0.5) * vary;
    g.fillStyle = shade(base, v);
    g.fillRect(i * step, j * step, step, step);
  }
  g.strokeStyle = joint; g.lineWidth = Math.max(1.5, s / 220);
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * step, 0); g.lineTo(i * step, s); g.stroke(); g.beginPath(); g.moveTo(0, i * step); g.lineTo(s, i * step); g.stroke(); }
});

/** Tablas de madera. */
const planks = (base: string) => canvasTex(512, (g, s) => {
  const n = 8, h = s / n;
  for (let j = 0; j < n; j++) {
    g.fillStyle = shade(base, (Math.random() - 0.5) * 14);
    g.fillRect(0, j * h, s, h);
    for (let k = 0; k < 30; k++) { g.strokeStyle = `rgba(80,50,20,${Math.random() * 0.08})`; const y = j * h + Math.random() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(s / 3, y + 3, (2 * s) / 3, y - 3, s, y); g.stroke(); }
    g.fillStyle = 'rgba(60,40,20,.35)'; g.fillRect(0, j * h, s, 2);
    g.fillRect(((j * 37) % 8) * (s / 8), j * h, 2, h);
  }
});

/** Alfombra con borde y textura de tejido. */
const rugTex = (base: string, border: string) => canvasTex(256, (g, s) => {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`; g.fillRect(Math.random() * s, Math.random() * s, 2, 2); }
  g.strokeStyle = border; g.lineWidth = s * 0.06; g.strokeRect(s * 0.06, s * 0.06, s * 0.88, s * 0.88);
});

/** Cuadro abstracto (sin personas ni obras). */
const artTex = (v: number) => canvasTex(256, (g, s) => {
  g.fillStyle = '#2E2D2A'; g.fillRect(0, 0, s, s);
  g.fillStyle = '#F4EFE6'; g.fillRect(s * 0.05, s * 0.05, s * 0.9, s * 0.9);
  if (v === 0) {
    g.fillStyle = '#E3D6C0'; g.fillRect(s * 0.1, s * 0.1, s * 0.8, s * 0.8);
    g.fillStyle = '#8E9C93'; g.beginPath(); g.moveTo(s * 0.1, s * 0.9); g.lineTo(s * 0.55, s * 0.45); g.lineTo(s * 0.9, s * 0.9); g.fill();
    g.fillStyle = '#D9A066'; g.beginPath(); g.arc(s * 0.68, s * 0.32, s * 0.1, 0, Math.PI * 2); g.fill();
  } else {
    g.fillStyle = '#C9B79A'; g.fillRect(s * 0.38, s * 0.1, s * 0.24, s * 0.8);
    g.fillStyle = '#5F6E69'; g.fillRect(s * 0.1, s * 0.62, s * 0.28, s * 0.28);
  }
});

/** Lavarropas: frente con ojo de buey. */
const washerTex = () => canvasTex(256, (g, s) => {
  g.fillStyle = '#F5F5F2'; g.fillRect(0, 0, s, s);
  g.fillStyle = '#D8DCDC'; g.fillRect(0, 0, s, s * 0.18);
  g.fillStyle = '#9AA4A6'; g.beginPath(); g.arc(s / 2, s * 0.6, s * 0.3, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#C9D4D6'; g.beginPath(); g.arc(s / 2, s * 0.6, s * 0.24, 0, Math.PI * 2); g.fill();
});

/** Rótulo de nivel en mono. */
function labelTex(text: string) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d')!;
  const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-plex-mono').trim();
  g.font = `500 64px ${mono ? `${mono},` : ''}"IBM Plex Mono",monospace`;
  g.fillStyle = '#1C1C1C'; g.textAlign = 'right'; g.textBaseline = 'middle';
  g.fillText(text, 250, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function shade(hex: string, d: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + d)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/* ---------- Materiales ---------- */

type Mats = Record<string, THREE.Material>;

function makeMats(): Mats {
  const std = (color: string, roughness = 0.8, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#D6E6E8', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide });
  const wood = planks('#B88E62');
  return {
    concrete: std('#D3D0C7', 0.92), wall: std('#E8E3D8', 0.95), med: std('#DCD8CE', 0.95),
    fBalcon: std('#FFFFFF', 0.75, 0, { map: tiles('#DAD6CB', '#B9B4A8', 6) }),
    fCocina: std('#FFFFFF', 0.5, 0, { map: tiles('#EDE9E0', '#C9C4B8', 10) }),
    fBano: std('#FFFFFF', 0.35, 0, { map: tiles('#E4EBEA', '#B7C4C3', 18, 4) }),
    fVestidor: std('#FFFFFF', 0.6, 0, { map: planks('#C9A57A') }),
    fRoof: std('#CFCDC4', 0.95),
    cab: std('#F2EFE8', 0.55), cab2: std('#E9E4DA', 0.55), stone: std('#4C4B47', 0.3), steel: std('#C9CED0', 0.32, 0.85),
    chrome: std('#EEF1F2', 0.12, 1), dark: std('#4A4945', 0.45, 0.6), rail3: std('#6F6E68', 0.4, 0.7),
    wire: std('#9AA2A5', 0.4, 0.75, { transparent: true, opacity: 0.75 }), bin: std('#7A7973', 0.45, 0.5),
    ceramic: std('#FBFBF8', 0.12), sinkw: std('#E9ECEC', 0.15), sink: std('#A9B1B3', 0.25, 0.9), drain: std('#BFC6C8', 0.3, 0.9),
    water: std('#BFD3D5', 0.05, 0, { transparent: true, opacity: 0.8 }), mirror: std('#CFDCDE', 0.06, 0.25, { envMapIntensity: 2 }),
    glass, furn: std('#CFC6B6', 0.95), wood: std('#FFFFFF', 0.6, 0, { map: wood }),
    cloth0: std('#C9BFAE', 1), cloth1: std('#8E8D87', 1), cloth2: std('#E7E1D3', 1), cloth3: std('#B5A58C', 1), cloth4: std('#6F7C80', 1), cloth5: std('#D8CFC0', 1),
    pot: std('#A85C38', 0.8), leaf: std('#5A7B4F', 0.75), leaf2: std('#6E8F5F', 0.75),
    rug: std('#FFFFFF', 1, 0, { map: rugTex('#C4B9A3', '#A39780') }), rugV: std('#FFFFFF', 1, 0, { map: rugTex('#D3C7B4', '#B3A690') }),
    runner: std('#FFFFFF', 1, 0, { map: rugTex('#9DA8A4', '#7C8884') }), mat: std('#FFFFFF', 1, 0, { map: rugTex('#E6EBEB', '#C5CFCF') }),
    art0: std('#FFFFFF', 0.7, 0, { map: artTex(0) }), art1: std('#FFFFFF', 0.7, 0, { map: artTex(1) }),
    tile: std('#FFFFFF', 0.3, 0, { map: tiles('#F2F0EA', '#C9C5BB', 8, 3) }), tileB: std('#FFFFFF', 0.25, 0, { map: tiles('#E8EFEE', '#B9C6C5', 8, 3) }),
    fridge: std('#DADFE0', 0.28, 0.55), washer: std('#FFFFFF', 0.3, 0, { map: washerTex() }), washerSide: std('#E9E9E5', 0.35),
    towel0: std('#E6DCCB', 1), towel1: std('#B4C2BF', 1), cushion0: std('#D6C09E', 1), cushion1: std('#9AA7A3', 1),
    vase: std('#3E4A47', 0.3), book: std('#B05A3C', 0.8), bowl: std('#ECE7DE', 0.3), bottle0: std('#7FA6B0', 0.25), bottle1: std('#E6CF8C', 0.25),
    basket: std('#B79B70', 0.9), shadeL: std('#F6EBD3', 0.6, 0, { emissive: new THREE.Color('#FFD9A0'), emissiveIntensity: 0.9 }),
    tank: std('#AAB4B6', 0.35, 0.6), mullion: std('#3F3E3A', 0.5, 0.6), stair: std('#FFFFFF', 0.6, 0, { map: planks('#A9825A') }), rug3: std('#C4B9A3', 1),
    lamp: std('#FFF4DE', 0.5, 0, { emissive: new THREE.Color('#FFE2B0'), emissiveIntensity: 1.4 }),
  };
}

/** Material de cada clase de caja de las escenas. */
function matKey(cls: string): string {
  const [b, v] = cls.split(' ');
  const k = v ? Number(v.slice(1)) || 0 : 0;
  switch (b) {
    case 'cloth': return `cloth${k}`;
    case 'towel': return `towel${v ? 1 : 0}`;
    case 'cushion': return `cushion${v ? 1 : 0}`;
    case 'bottle': return `bottle${v ? 1 : 0}`;
    case 'art': return 'art0';
    case 'art2': return 'art1';
    case 'wood3': case 'board': case 'deck': return 'wood';
    case 'door': case 'carousel': case 'spice': return 'cab2';
    case 'glass3': case 'alero': return 'glass';
    case 'post': case 'rail': case 'cord': return 'dark';
    case 'par': case 'sm': case 'col': case 'slab': return 'concrete';
    default: return b;
  }
}

/* ---------- Geometrías ---------- */

const UNIT = new THREE.BoxGeometry(1, 1, 1);
const ROUND_CLS = new Set(['cab', 'cab2', 'furn', 'ceramic', 'fridge', 'washer', 'cushion', 'tank', 'sm', 'bin']);
const CYL_CLS = new Set(['pot', 'vase', 'bowl', 'bottle']);
const LEAF_CLS = new Set(['leaf', 'leaf2']);
const CYL = new THREE.CylinderGeometry(0.5, 0.42, 1, 24);
const LEAF = new THREE.IcosahedronGeometry(0.5, 2);
const roundCache = new Map<string, THREE.BufferGeometry>();

function geometryFor(b: BoxProps): { geo: THREE.BufferGeometry; scaled: boolean } {
  const base = b.cls.split(' ')[0];
  if (CYL_CLS.has(base)) return { geo: CYL, scaled: true };
  if (LEAF_CLS.has(base)) return { geo: LEAF, scaled: true };
  if (ROUND_CLS.has(base) && Math.min(b.w, b.h, b.d) > 6) {
    const key = `${b.w}|${b.h}|${b.d}`;
    let g = roundCache.get(key);
    if (!g) { g = new RoundedBoxGeometry(b.w * S, b.h * S, b.d * S, 2, Math.min(b.w, b.h, b.d) * S * 0.06); roundCache.set(key, g); }
    return { geo: g, scaled: false };
  }
  return { geo: UNIT, scaled: true };
}

/** Posición de una caja (coordenadas del corte, y hacia abajo) en la escena. ox/oy: origen del grupo. */
function place(b: BoxProps, top: number, ox = 0, oy = 0): [number, number, number] {
  return [(ox + b.x + b.w / 2 - W / 2) * S, (H / 2 - (top + oy + b.y + b.h / 2)) * S, (b.z ?? 0) * S];
}

function Mesh({ b, top, mats, ox = 0, oy = 0, material }: { b: BoxProps; top: number; mats: Mats; ox?: number; oy?: number; material?: THREE.Material }) {
  const { geo, scaled } = geometryFor(b);
  const mat = material ?? mats[matKey(b.cls)] ?? mats.concrete;
  const isLeaf = LEAF_CLS.has(b.cls.split(' ')[0]);
  const transparent = (mat as THREE.MeshStandardMaterial).transparent;
  const scale: [number, number, number] = scaled ? [Math.max(b.w, 0.6) * S, Math.max(b.h, 0.6) * S, Math.max(b.d, 0.6) * S] : [1, 1, 1];
  if (isLeaf) scale[1] *= 1.15;
  if (b.rz) {
    // Pasamanos: gira desde su borde izquierdo
    const [, cy, cz] = place(b, top, ox, oy);
    const px = (ox + b.x - W / 2) * S;
    return (
      <group position={[px, cy, cz]} rotation={[0, 0, (-b.rz * Math.PI) / 180]}>
        <mesh geometry={geo} material={mat} position={[(b.w / 2) * S, 0, 0]} scale={scale} castShadow receiveShadow />
      </group>
    );
  }
  return <mesh geometry={geo} material={mat} position={place(b, top, ox, oy)} scale={scale} castShadow={!transparent} receiveShadow />;
}

/* ---------- Producto: se ilumina al pasar y lleva a su categoría ---------- */

const HOVER = new THREE.Color('#D16B21');

function Product({ catg, boxes, top, mats, ox, oy, floor, ctrl, onHover, onPick }: {
  catg: string; boxes: BoxProps[]; top: number; mats: Mats; ox?: number; oy?: number; floor: number;
  ctrl: React.RefObject<BuildingCtrl>; onHover: Props['onHover']; onPick: Props['onPick'];
}) {
  // Materiales propios del producto, para iluminarlo sin tocar el resto
  const own = useMemo(() => {
    const m = new Map<string, THREE.Material>();
    boxes.forEach((b) => { const k = matKey(b.cls); if (!m.has(k)) m.set(k, (mats[k] ?? mats.concrete).clone()); });
    return m;
  }, [boxes, mats]);
  const [hover, setHover] = useState(false);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    own.forEach((m) => {
      const s = m as THREE.MeshStandardMaterial;
      if (!s.emissive) return;
      if (hover) { s.userData.e ??= { c: s.emissive.clone(), i: s.emissiveIntensity }; s.emissive.copy(HOVER); s.emissiveIntensity = 0.32; }
      else if (s.userData.e) { s.emissive.copy(s.userData.e.c); s.emissiveIntensity = s.userData.e.i; }
    });
    invalidate();
  }, [hover, own, invalidate]);

  const live = () => floor < (ctrl.current?.k ?? LEVELS);
  const enter = (e: ThreeEvent<PointerEvent>) => { if (!live()) return; e.stopPropagation(); setHover(true); onHover(catg, e.nativeEvent.clientX, e.nativeEvent.clientY); };
  return (
    <group
      onPointerOver={enter}
      onPointerMove={(e) => { if (!live()) return; e.stopPropagation(); onHover(catg, e.nativeEvent.clientX, e.nativeEvent.clientY); }}
      onPointerOut={() => { setHover(false); onHover(null, 0, 0); }}
      onClick={(e) => { if (!live()) return; e.stopPropagation(); onPick(catg); }}>
      {boxes.map((b, i) => <Mesh key={i} b={b} top={top} mats={mats} ox={ox} oy={oy} material={own.get(matKey(b.cls))} />)}
    </group>
  );
}

/* ---------- Un nivel del edificio ---------- */

const FLOOR_MAT: Record<string, string> = { balcon: 'fBalcon', cocina: 'fCocina', bano: 'fBano', vestidor: 'fVestidor', roof: 'fRoof' };

function Level({ n, mats, name, ctrl, onHover, onPick }: { n: number; mats: Mats; name: string; ctrl: React.RefObject<BuildingCtrl>; onHover: Props['onHover']; onPick: Props['onPick'] }) {
  const { y0, y1 } = levelBox(n);
  const h = y1 - y0, room = h - SLAB, top = y0 - TOP;
  const amb = FLOORS.find((f) => f.nivel === n)?.amb ?? 'roof';
  const items = useMemo(() => (n < 8 ? sceneItems(n, room, D) : []), [n, room]);
  const label = useMemo(() => labelTex(name), [name]);
  const ref = useRef<THREE.Group>(null);
  const drop = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  // Al armarse, el piso baja a su lugar; si se desarma (al subir), desaparece
  useFrame((_, dt) => {
    const g = ref.current!;
    const on = n < (ctrl.current?.k ?? LEVELS);
    if (!on) { g.visible = false; drop.current = 1.6; return; }
    g.visible = true;
    if (drop.current > 0.0005) {
      drop.current += (0 - drop.current) * Math.min(1, dt * 7);
      if (drop.current < 0.0005) drop.current = 0;
      invalidate();
    }
    g.position.y = drop.current;
  });

  const B = (x: number, y: number, w: number, hh: number, d: number, cls: string, z = 0): BoxProps => ({ x, y, z, w, h: hh, d, cls });
  const mid = (H / 2 - (top + room / 2)) * S;

  return (
    <group ref={ref}>
      {/* Losa y solado del ambiente */}
      <Mesh b={B(0, room, W, SLAB, D, 'slab')} top={top} mats={mats} />
      <Mesh b={B(1, room - 0.6, W - 2, 0.6, D - 2, 'floor')} top={top} mats={mats} material={mats[FLOOR_MAT[amb]]} />
      {n < 8 ? (
        <>
          <Mesh b={B(0, 0, W, room, 4, 'wall', -D / 2 - 2)} top={top} mats={mats} />
          <Mesh b={B(-6, 0, 6, room + SLAB, D, 'med')} top={top} mats={mats} />
          {/* Fachada vidriada: vidrio, parantes cada 43 y travesaños */}
          <Mesh b={B(W - 2, 0, 2, room, D, 'glass3')} top={top} mats={mats} />
          {Array.from({ length: 5 }, (_, i) => <Mesh key={i} b={B(W - 3, 0, 3, room, 3, 'mullion', -D / 2 + 2 + i * 41.5)} top={top} mats={mats} />)}
          <Mesh b={B(W - 3, 0, 3, 4, D, 'mullion')} top={top} mats={mats} />
          <Mesh b={B(W - 3, room * 0.62, 3, 2, D, 'mullion')} top={top} mats={mats} />
          <Mesh b={B(0, 0, COL, room, COL, 'col', D / 2 - COL / 2)} top={top} mats={mats} />
          <Mesh b={B(W - COL, 0, COL, room, COL, 'col', D / 2 - COL / 2)} top={top} mats={mats} />
          {/* Luz del cielorraso */}
          {[0.28, 0.72].map((f) => <Mesh key={f} b={B(W * f - 18, 0, 36, 1, 36, 'lamp')} top={top} mats={mats} />)}
          <pointLight position={[-0.6, mid + room * S * 0.36, 0.1]} color="#FFDDB0" intensity={0.55} distance={3.6} decay={2} />
          {items.map((it, i) => it.catg
            ? <Product key={i} catg={it.catg} boxes={it.boxes} top={top} mats={mats} floor={n} ctrl={ctrl} onHover={onHover} onPick={onPick} />
            : <group key={i}>{it.boxes.map((b, j) => <Mesh key={j} b={b} top={top} mats={mats} />)}</group>)}
        </>
      ) : (
        <>
          <Mesh b={B(0, room - 18, W, 18, 8, 'par', D / 2 - 4)} top={top} mats={mats} />
          <Mesh b={B(0, room - 18, W, 18, 8, 'par', -D / 2 + 4)} top={top} mats={mats} />
          <Mesh b={B(0, room - 18, 8, 18, D, 'par')} top={top} mats={mats} />
          <Mesh b={B(W - 8, room - 18, 8, 18, D, 'par')} top={top} mats={mats} />
          <Mesh b={B(300, room - 44, 110, 44, 80, 'sm', -30)} top={top} mats={mats} />
          <Mesh b={B(318, room - 78, 74, 34, 56, 'tank', -30)} top={top} mats={mats} />
          <Mesh b={B(90, room - 16, 70, 16, 50, 'sm', 10)} top={top} mats={mats} />
        </>
      )}
      {n === 1 && (
        // Balcón en voladizo: deck de madera, baranda de vidrio con pasamanos y postes
        <Product catg="Barandas de vidrio" top={top} mats={mats} ox={W} oy={room} floor={n} ctrl={ctrl} onHover={onHover} onPick={onPick} boxes={[
          B(0, 0, 70, SLAB, 140, 'deck'),
          B(0, -35, 70, 35, 1, 'glass3', 68), B(0, -35, 70, 35, 1, 'glass3', -68), B(68, -35, 1, 35, 136, 'glass3'),
          B(0, -38, 70, 3, 4, 'rail', 68), B(0, -38, 70, 3, 4, 'rail', -68), B(68, -38, 4, 3, 140, 'rail'),
          ...[-68, -23, 23, 68].map((z) => B(66, -38, 4, 38, 4, 'post', z)),
        ]} />
      )}
      {n === 0 && (
        <Product catg="Fachadas y aleros de vidrio" top={top} mats={mats} ox={W} oy={24} floor={n} ctrl={ctrl} onHover={onHover} onPick={onPick} boxes={[
          B(0, 0, 60, 3, 130, 'alero'),
          { ...B(0, -30, 72, 2, 2, 'post', 55), rz: -24.8 }, { ...B(0, -30, 72, 2, 2, 'post', -55), rz: -24.8 },
        ]} />
      )}
      {/* Rótulo del nivel, a la izquierda */}
      <mesh position={[(-W / 2 - 52) * S, mid, (D / 2) * S]}>
        <planeGeometry args={[0.6, 0.3]} />
        <meshBasicMaterial map={label} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- Escena ---------- */

function Scene({ ctrl, names, onHover, onPick }: Props) {
  const mats = useMemo(makeMats, []);
  const { gl, scene, camera, size, invalidate } = useThree();
  const rig = useRef<THREE.Group>(null);
  const ry = useRef(ctrl.current?.ry ?? -26);

  // Reflejos suaves de un ambiente interior, generado en el navegador
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.35;
    invalidate();
    return () => { env.dispose(); pm.dispose(); };
  }, [gl, scene, invalidate]);

  useEffect(() => { if (ctrl.current) ctrl.current.invalidate = invalidate; }, [ctrl, invalidate]);

  // Cámara: el edificio entero, con aire arriba y abajo
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const fov = (cam.fov * Math.PI) / 180;
    const needH = H * S * 1.32, needW = (W + 300) * S * 1.08;
    const dist = Math.max(needH / 2 / Math.tan(fov / 2), needW / 2 / Math.tan(fov / 2) / cam.aspect);
    cam.position.set(0, 0, dist);
    cam.lookAt(0, 0.05, 0);
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);

  // El giro sigue al scroll con suavidad
  useFrame((_, dt) => {
    const target = ctrl.current?.ry ?? -26;
    if (Math.abs(target - ry.current) > 0.01) { ry.current += (target - ry.current) * Math.min(1, dt * 6); invalidate(); }
    if (rig.current) rig.current.rotation.y = (ry.current * Math.PI) / 180;
  });

  return (
    <>
      <hemisphereLight args={['#FFF6EA', '#B9B2A6', 0.55]} />
      <directionalLight position={[-3.2, 5.5, 9]} intensity={1.55} color="#FFF1DE" castShadow
        shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-radius={5}
        shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-camera-near={0.5} shadow-camera-far={25} />
      <group rotation={[(8 * Math.PI) / 180, 0, 0]}>
        <group ref={rig}>
          {Array.from({ length: LEVELS }, (_, n) => <Level key={n} n={n} mats={mats} name={names[n]} ctrl={ctrl} onHover={onHover} onPick={onPick} />)}
          {/* Vereda y sombra en el piso */}
          <mesh position={[0.3, (-H / 2) * S - 0.02, 0]} receiveShadow>
            <boxGeometry args={[(W + 120) * S, 0.04, (D + 120) * S]} />
            <meshStandardMaterial color="#E6E3DB" roughness={0.95} />
          </mesh>
          <mesh position={[0, (-H / 2) * S - 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[5.5, 48]} />
            <shadowMaterial opacity={0.12} />
          </mesh>
        </group>
      </group>
    </>
  );
}

/** El lienzo: transparente, sobre la cuadrícula de la sección. Solo dibuja cuando algo cambia. */
export default function BuildingGL(props: Props) {
  return (
    <Canvas className="b3gl" frameloop="demand" shadows="soft" dpr={[1, 1.75]} camera={{ fov: 28, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 0.92 }}
      onPointerMissed={() => props.onPick(null)}>
      <Scene {...props} />
    </Canvas>
  );
}
