type Props = { number: number; label: string };

/**
 * Raya fina con el numero y el nombre de la seccion. Repite lo que dice el
 * titular, asi que no se lee en voz alta.
 */
export function SectionMark({ number, label }: Props) {
  return (
    <p className="mark" aria-hidden="true">
      <span className="num">{String(number).padStart(2, "0")}</span>
      {label}
    </p>
  );
}
