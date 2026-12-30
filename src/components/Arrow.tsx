export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d={back ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"} />
    </svg>
  );
}

/** Flecha de los enlaces que salen de la pagina. */
export function OutArrow() {
  return (
    <svg className="out" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

/** Flecha de los enlaces que bajan o suben dentro de la pagina. */
export function JumpArrow({ up = false }: { up?: boolean }) {
  return (
    <svg className={up ? "jump jump--up" : "jump"} viewBox="0 0 16 16" aria-hidden="true">
      <path d={up ? "M8 13V3.5M4 7.5l4-4 4 4" : "M8 3v9.5M4 8.5l4 4 4-4"} />
    </svg>
  );
}

/** El simbolo de LinkedIn sin su recuadro, para que tome el color del boton. */
export function LinkedInIcon() {
  return (
    <svg viewBox="3 3 18 18" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564z" />
    </svg>
  );
}
