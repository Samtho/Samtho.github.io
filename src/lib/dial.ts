import type { TimelineEntry } from "@/data/schema";

/** Tramo del dial en el que suena una misma etapa. Meses absolutos, incluidos. */
export type Segment = { id: string; from: number; to: number };

/** "2019-09" a meses absolutos. Con solo el anio, cuenta desde enero. */
export function toMonth(value: string): number {
  const [year, month = "1"] = value.split("-");
  return Number(year) * 12 + Number(month) - 1;
}

/**
 * Reparte el tiempo entre etapas, sin huecos ni solapes.
 * Manda el trabajo mas reciente; si no hay ninguno, la formacion en curso;
 * si tampoco, sigue sonando la etapa anterior.
 */
export function buildSegments(entries: TimelineEntry[], now: number): Segment[] {
  const spans = entries
    .filter((entry) => entry.kind !== "certification")
    .map((entry) => ({
      id: entry.id,
      kind: entry.kind,
      from: toMonth(entry.start),
      to: entry.end === null ? now : toMonth(entry.end),
    }));
  const first = Math.min(
    ...spans.filter((span) => span.kind === "work").map((span) => span.from),
  );

  const segments: Segment[] = [];
  for (let month = first; month <= now; month += 1) {
    const playing = spans
      .filter((span) => span.from <= month && month <= span.to)
      .sort(
        (a, b) =>
          Number(b.kind === "work") - Number(a.kind === "work") ||
          b.from - a.from,
      )[0];
    const last = segments.at(-1);
    if (last && (!playing || playing.id === last.id)) last.to = month;
    else if (playing) segments.push({ id: playing.id, from: month, to: month });
  }
  return segments;
}

/** Meses que tarda en limpiarse la senal al entrar en una etapa. */
const FADE = 5;

/** Que etapa suena en un mes y con cuanta claridad, de 0 (ruido) a 1. */
export function tune(
  month: number,
  segments: Segment[],
): { index: number; clarity: number } {
  const found = segments.findIndex(
    (segment) => month < segment.to + 0.5 && month >= segment.from - 0.5,
  );
  const index =
    found >= 0 ? found : month < (segments[0]?.from ?? 0) ? 0 : segments.length - 1;
  const segment = segments[index];
  if (!segment) return { index: 0, clarity: 1 };

  // En los extremos del dial no hay emisora vecina que meta ruido.
  const left = index === 0 ? Infinity : month - segment.from + 0.5;
  const right =
    index === segments.length - 1 ? Infinity : segment.to - month + 0.5;
  const half = (segment.to - segment.from) / 2;
  const fade = Math.min(FADE, Math.max(0.5, half));
  const clarity = Math.min(1, Math.max(0, Math.min(left, right) / fade));
  return { index, clarity };
}

/** Punto donde una etapa se oye mejor. La actual se sintoniza en hoy. */
export function centerOf(index: number, segments: Segment[]): number {
  const segment = segments[index];
  if (!segment) return 0;
  return index === segments.length - 1
    ? segment.to
    : Math.round((segment.from + segment.to) / 2);
}
