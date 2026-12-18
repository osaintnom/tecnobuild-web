import { EUROTECHNOLOGIE_URL } from '@/content/site';

/** "Eurotechnologie Group" siempre enlaza al sitio del grupo, en una pestaña nueva (ver CLAUDE.md). */
export function EtgLink({ children = 'Eurotechnologie Group' }: { children?: React.ReactNode }) {
  return <a className="etg" href={EUROTECHNOLOGIE_URL} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** Perfect Display: trabajamos junto a ellos en Shenzhen. Nunca «socio» ni «parte del grupo»; siempre con enlace. */
export function PdLink({ children = 'Perfect Display' }: { children?: React.ReactNode }) {
  return <a className="etg" href="https://www.perfectdisplay.com/" target="_blank" rel="noopener noreferrer">{children}</a>;
}
