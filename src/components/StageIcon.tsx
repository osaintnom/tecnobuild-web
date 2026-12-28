/**
 * Íconos de línea para cada etapa del recorrido «De la fábrica a tu obra» (bloque 3 de Inicio).
 * Mismo trazo que el corte del edificio; la parte en naranja (.ac) se enciende cuando la etapa está activa.
 * Orden (las 7 etapas de docs/textos-portada.md, 3a-bis): 0 reunión · 1 fábrica y muestras · 2 cotización · 3 validación ·
 * 4 envío por mar · 5 despacho y entrega · 6 instalación.
 */
const PATHS: React.ReactNode[] = [
  // Reunión: dos globos de diálogo; el segundo aparece como respuesta
  <>
    <path d="M6 10h30v20H18l-8 7v-7H6z" />
    <path className="ac mv" d="M42 22h12v18h-4v7l-8-7H28v-6" />
  </>,
  // Fábrica y muestras: la lupa recorre la muestra
  <>
    <rect x="6" y="30" width="22" height="16" />
    <path d="M6 38h22" />
    <g className="mv">
      <circle className="ac" cx="34" cy="20" r="11" />
      <path className="ac" d="M42 28l12 12" />
    </g>
  </>,
  // Cotización: hoja con renglones que se escriben y el total al final
  <>
    <path d="M14 6h24l10 10v38H14z" />
    <path d="M38 6v10h10" />
    <path className="dr" pathLength={1} d="M20 24h22" />
    <path className="dr" pathLength={1} d="M20 31h22" />
    <path className="dr" pathLength={1} d="M20 38h14" />
    <path className="ac dr" pathLength={1} d="M20 46h22" />
  </>,
  // Validación: marco medido contra el plano; el visto se dibuja
  <>
    <rect x="8" y="10" width="30" height="40" />
    <path d="M14 16h18v28H14z" />
    <path d="M46 10v40M43 10h6M43 50h6" />
    <circle className="ac dr" pathLength={1} cx="44" cy="44" r="9" />
    <path className="ac dr" pathLength={1} d="M40 44l3 3 5-6" />
  </>,
  // Envío por mar: el buque se mece sobre el agua
  <>
    <g className="mv">
      <path d="M8 36h44l-6 12H14z" />
      <path className="ac" d="M18 36V26h10v10M30 36V22h10v14" />
    </g>
    <path className="mv2" d="M4 54c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3 4 3 8 3" />
  </>,
  // Despacho y entrega: el camión llega
  <g className="mv">
    <path d="M4 18h32v24H4z" />
    <path d="M36 26h12l8 9v7H36z" />
    <circle cx="14" cy="46" r="5" />
    <circle cx="46" cy="46" r="5" />
    <path className="ac" d="M10 28h16M10 34h10" />
  </g>,
  // Instalación: ventana con nivel; la burbuja se centra
  <>
    <rect x="10" y="8" width="40" height="34" />
    <path d="M30 8v34M10 25h40" />
    <rect className="ac" x="12" y="48" width="36" height="7" />
    <circle className="ac mv" cx="30" cy="51.5" r="2" />
  </>,
];

/**
 * Lo que viaja en la punta de la línea (pedido del usuario, 28/12/2026): charla, lupa, hoja, buque y camión.
 * Sin avión: el sitio dice que el envío es por mar.
 */
const RIDER: React.ReactNode[] = [
  <path key="a" d="M4 5h16v11h-9l-4 4v-4H4z" />,
  <><circle cx="10" cy="10" r="6" /><path d="M15 15l5 5" /></>,
  <><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h7M9 15h7" /></>,
  <><path d="M3 14h18l-3 5H6z" /><path d="M8 14V9h8v5M12 9V5" /></>,
  <><path d="M2 7h11v9H2z" /><path d="M13 10h5l3 3.5V16h-8z" /><circle className="w" cx="6.5" cy="17.5" r="2" /><circle className="w" cx="17" cy="17.5" r="2" /></>,
];
/** Qué figura lleva la línea según cuántas etapas ya encendió (0 a 7). */
export const RIDER_POR_ETAPAS = [0, 0, 1, 2, 3, 3, 4, 4];

export function RouteRider() {
  return (
    <span className="o-rider" data-g="0" aria-hidden="true">
      {RIDER.map((g, i) => (
        <svg key={i} viewBox="0 0 24 24" width="24" height="24" focusable="false">{g}</svg>
      ))}
    </span>
  );
}

export function StageIcon({ i }: { i: number }) {
  return (
    <svg className={`o-ic ic-${i}`} viewBox="0 0 60 60" width="60" height="60" aria-hidden="true" focusable="false">
      {PATHS[i]}
    </svg>
  );
}
