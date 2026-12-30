import type { ReactNode } from "react";
import type { AchievementView } from "@/lib/view";

/**
 * Iconos por piezas sobre una cuadricula de 48. Cada pieza con `data-move` se
 * anima al pasar por encima de la tarjeta (ver "Iconos" en globals.css).
 * `tint` es el relleno suave que da cuerpo al trazo.
 */
const ICONS: Record<AchievementView["icon"], ReactNode> = {
  // Un tablero de retrospectiva: tres columnas y sus notas.
  board: (
    <>
      <rect className="tint" x="5" y="8" width="38" height="32" rx="5" />
      <path d="M17.7 14v20M30.3 14v20" opacity="0.45" />
      <rect data-move="note" className="solid" x="8.5" y="13" width="6" height="6" rx="1.5" />
      <rect data-move="note" className="solid" x="8.5" y="22" width="6" height="6" rx="1.5" />
      <rect data-move="note" className="solid" x="21" y="13" width="6" height="6" rx="1.5" />
      <rect data-move="note" className="solid" x="33.5" y="13" width="6" height="6" rx="1.5" />
      <rect data-move="note" className="solid" x="33.5" y="22" width="6" height="6" rx="1.5" />
    </>
  ),
  // Un bus de perfil sobre su carretera.
  bus: (
    <>
      <g data-move="ride">
        <path className="tint" d="M5 33V15a5 5 0 0 1 5-5h26.5a4 4 0 0 1 3.9 3.1L43 24v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
        <path d="M5 23.5h37.8M15.5 10v13.5M27 10v13.5" />
      </g>
      <circle className="paper" cx="14" cy="35" r="4" />
      <circle className="paper" cx="34" cy="35" r="4" />
      <path data-move="road" d="M2 43.5h44" strokeDasharray="7 5" />
    </>
  ),
  // Una diana con la flecha clavada en el centro.
  target: (
    <>
      <circle className="tint" cx="22" cy="26" r="17" />
      <circle data-move="ring" cx="22" cy="26" r="10" />
      <circle className="solid" cx="22" cy="26" r="3" />
      <g data-move="dart">
        <path d="M22 26 35 13" />
        <path className="paper" d="M35 13V7.5L40.5 2v5.5H46L40.5 13Z" />
      </g>
    </>
  ),
  // Barras que crecen y la linea que las une.
  rise: (
    <>
      <path d="M5 42h38" />
      <rect data-move="bar" className="tint" x="8" y="30" width="7" height="12" rx="1.5" />
      <rect data-move="bar" className="tint" x="20.5" y="24" width="7" height="18" rx="1.5" />
      <rect data-move="bar" className="tint" x="33" y="17" width="7" height="25" rx="1.5" />
      <path data-move="line" pathLength={1} d="M7 21l11-7 8 3.5L39 6.5" />
      <path data-move="tip" d="M32.5 5.5 39.5 6l-1.5 7" />
    </>
  ),
  // Una pregunta y su respuesta.
  talk: (
    <>
      <path data-move="ask" className="tint" d="M9 6h20a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H16l-7 6v-6a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" />
      <g data-move="reply">
        <path className="paper" d="M39 18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4v6l-7-6H21a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4Z" />
        <circle data-move="dot" className="solid" cx="24" cy="27" r="1.6" />
        <circle data-move="dot" className="solid" cx="30" cy="27" r="1.6" />
        <circle data-move="dot" className="solid" cx="36" cy="27" r="1.6" />
      </g>
    </>
  ),
  // Birrete con la borla suelta.
  teach: (
    <>
      <path className="tint" d="M12 22v11c3.5 3 7.5 4.5 12 4.5S32.5 36 36 33V22" />
      <g data-move="cap">
        <path className="paper" d="M24 9 3.5 18.5 24 28l20.5-9.5Z" />
        <g data-move="tassel">
          <path d="M40 20.5V32" />
          <path className="solid" d="M38 32h4l1 6h-6Z" />
        </g>
      </g>
    </>
  ),
};

export function AchievementIcon({ icon }: { icon: AchievementView["icon"] }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {ICONS[icon]}
    </svg>
  );
}
