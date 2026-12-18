/**
 * Íconos de línea para cada etapa del recorrido «De la fábrica a tu obra» (bloque 3 de Inicio).
 * Mismo trazo que el corte del edificio; la parte en naranja (.ac) se enciende cuando la etapa está activa.
 * Orden (las 7 etapas de docs/textos-portada.md, 3a-bis): 0 reunión · 1 cotización · 2 fábrica y muestras · 3 validación ·
 * 4 envío por mar · 5 despacho y entrega · 6 instalación.
 */
const PATHS: React.ReactNode[] = [
  // Reunión: dos globos de diálogo
  <>
    <path d="M6 10h30v20H18l-8 7v-7H6z" />
    <path className="ac" d="M42 22h12v18h-4v7l-8-7H28v-6" />
  </>,
  // Cotización: hoja con renglones y total
  <>
    <path d="M14 6h24l10 10v38H14z" />
    <path d="M38 6v10h10" />
    <path d="M20 24h22M20 31h22M20 38h14" />
    <path className="ac" d="M20 46h22" />
  </>,
  // Fábrica y muestras: muestra bajo la lupa
  <>
    <rect x="6" y="30" width="22" height="16" />
    <path d="M6 38h22" />
    <circle className="ac" cx="34" cy="20" r="11" />
    <path className="ac" d="M42 28l12 12" />
  </>,
  // Validación: marco medido contra el plano
  <>
    <rect x="8" y="10" width="30" height="40" />
    <path d="M14 16h18v28H14z" />
    <path d="M46 10v40M43 10h6M43 50h6" />
    <circle className="ac" cx="44" cy="44" r="9" />
    <path className="ac" d="M40 44l3 3 5-6" />
  </>,
  // Envío por mar: buque sobre el agua
  <>
    <path d="M8 36h44l-6 12H14z" />
    <path className="ac" d="M18 36V26h10v10M30 36V22h10v14" />
    <path d="M4 54c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3 4 3 8 3" />
  </>,
  // Despacho y entrega: camión
  <>
    <path d="M4 18h32v24H4z" />
    <path d="M36 26h12l8 9v7H36z" />
    <circle cx="14" cy="46" r="5" />
    <circle cx="46" cy="46" r="5" />
    <path className="ac" d="M10 28h16M10 34h10" />
  </>,
  // Instalación: ventana con nivel
  <>
    <rect x="10" y="8" width="40" height="34" />
    <path d="M30 8v34M10 25h40" />
    <rect className="ac" x="12" y="48" width="36" height="7" />
    <circle className="ac" cx="30" cy="51.5" r="2" />
  </>,
];

export function StageIcon({ i }: { i: number }) {
  return (
    <svg className="o-ic" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true" focusable="false">
      {PATHS[i]}
    </svg>
  );
}
