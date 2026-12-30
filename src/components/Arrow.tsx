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
