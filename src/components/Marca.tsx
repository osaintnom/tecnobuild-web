/**
 * «TECNO.BUILD» dentro de un párrafo, con el estilo del logo del menú (misma tipografía, peso y espaciado, el punto en naranja),
 * al tamaño del texto que lo rodea y sin cortarse entre líneas. Solo en texto corrido: no en títulos ni en el pie.
 */
export function Marca() {
  return <span className="marca">TECNO<span className="marca-dot">.</span>BUILD</span>;
}
