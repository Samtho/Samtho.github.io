/** Sustituye los huecos {clave} de una frase del diccionario. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (hole, key: string) =>
    key in values ? String(values[key]) : hole,
  );
}

/** Separa las cifras marcadas con asteriscos: "de *3,1* a *3,6*". */
export function splitFigures(text: string): Array<{ text: string; figure: boolean }> {
  return text
    .split("*")
    .map((part, index) => ({ text: part, figure: index % 2 === 1 }))
    .filter((part) => part.text !== "");
}
