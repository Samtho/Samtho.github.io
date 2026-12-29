export type TicRule = { id: string; label: string; tip: string; patterns: string[]; fixes: [string, string][] };
export type Hit = { id: string; from: number; to: number };

/** Con tres en el mismo parrafo, la skill manda reescribirlo. */
export const REWRITE_AT = 3;

const LETTER = "[\\p{L}\\p{N}]";
/** Limite de palabra que entiende las tildes, cosa que \b no hace. */
const EDGE = `(?:(?<!${LETTER})|(?!${LETTER}))`;

/** Busca todos los tics, en orden y sin que dos se pisen: gana el que empieza antes. */
export function findTics(text: string, rules: TicRule[]): Hit[] {
  const hits: Hit[] = [];
  for (const rule of rules) {
    for (const pattern of rule.patterns) {
      const search = new RegExp(`${EDGE}(?:${pattern})${EDGE}`, "giu");
      for (const match of text.matchAll(search)) {
        if (match[0]) {
          hits.push({ id: rule.id, from: match.index, to: match.index + match[0].length });
        }
      }
    }
  }
  hits.sort((a, b) => a.from - b.from || b.to - a.to);
  let end = 0;
  return hits.filter((hit) => {
    if (hit.from < end) return false;
    end = hit.to;
    return true;
  });
}

/** Los tics del parrafo mas cargado. Se mide por densidad, no por total. */
export function worstParagraph(text: string, hits: Hit[]): number {
  let start = 0;
  let worst = 0;
  for (const paragraph of text.split("\n")) {
    const end = start + paragraph.length;
    worst = Math.max(worst, hits.filter((hit) => hit.from >= start && hit.from <= end).length);
    start = end + 1;
  }
  return worst;
}

/** Marca de "aqui empieza frase": la letra que siga va en mayuscula. */
const CAPITAL = "\u0001";

/** Aplica los arreglos que son seguros sin entender el texto. */
export function cleanTics(text: string, rules: TicRule[]): string {
  const fixes = rules.flatMap((rule) =>
    rule.fixes.map(([find, replacement]) => ({
      search: new RegExp(`${EDGE}(?:${find})${EDGE}`, "giu"),
      replacement,
    })),
  );
  let result = text;
  // Un arreglo puede destapar otro. Con tres vueltas sobra.
  for (let round = 0; round < 3; round += 1) {
    const before = result;
    for (const { search, replacement } of fixes) {
      result = result.replace(search, (...found: Array<string | undefined>) => {
        const match = found[0] ?? "";
        const next = replacement.replace(/\$(\d)/g, (_, group: string) => found[Number(group)] ?? "");
        return /^[^\p{L}]*\p{Lu}/u.test(match) ? CAPITAL + next : next;
      });
    }
    result = result.replace(new RegExp(`${CAPITAL}+(\\P{L}*)(\\p{L}?)`, "gu"), (_, gap: string, letter: string) =>
      gap.replaceAll(CAPITAL, "") + letter.toUpperCase(),
    );
    if (result === before) break;
  }
  return result;
}

export type Piece = { text: string; id?: string };

/** Parte el texto en trozos normales y trozos marcados. */
export function pieces(text: string, hits: Hit[]): Piece[] {
  const parts: Piece[] = [];
  let at = 0;
  for (const hit of hits) {
    if (hit.from > at) parts.push({ text: text.slice(at, hit.from) });
    parts.push({ text: text.slice(hit.from, hit.to), id: hit.id });
    at = hit.to;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
