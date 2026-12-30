/**
 * Codigo de barras Code 39, para que el del carnet se pueda leer de verdad.
 * Cada caracter son nueve elementos, barra y hueco alternados: n estrecho, w ancho.
 * Solo estan los caracteres que usa el numero del carnet.
 */
const PATTERNS: Record<string, string> = {
  "0": "nnnwwnwnn",
  "1": "wnnwnnnnw",
  "2": "nnwwnnnnw",
  "3": "wnwwnnnnn",
  "4": "nnnwwnnnw",
  "5": "wnnwwnnnn",
  "6": "nnwwwnnnn",
  "7": "nnnwnnwnw",
  "8": "wnnwnnwnn",
  "9": "nnwwnnwnn",
  O: "wnnnwnnwn",
  S: "nnwnnnwwn",
  "-": "nwnnnnwnw",
  "*": "nwnnwnwnn",
};
const WIDE = 3;

export type Barcode = { width: number; bars: Array<{ x: number; width: number }> };

export function barcode(text: string): Barcode {
  const bars: Barcode["bars"] = [];
  let x = 0;
  // El asterisco abre y cierra el codigo: sin el, ningun lector lo reconoce.
  for (const character of `*${text}*`) {
    const pattern = PATTERNS[character];
    if (!pattern) throw new Error(`El codigo de barras no conoce "${character}"`);
    [...pattern].forEach((size, index) => {
      const width = size === "w" ? WIDE : 1;
      if (index % 2 === 0) bars.push({ x, width });
      x += width;
    });
    x += 1;
  }
  return { width: x - 1, bars };
}
