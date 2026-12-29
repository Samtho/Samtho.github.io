import type { Dictionary } from "@/i18n/getDictionary";
import { fill } from "./text";

export type Check = { label: string; ask: string; clue: string };
export type MeetingClues = Record<"blocker" | "task" | "decision" | "open" | "date", string>;
export type Outcome = {
  resultTitle: string;
  result: Array<{ label: string; items: string[] }>;
};

const LETTER = "[\\p{L}\\p{N}]";

/** El trozo del texto que coincide, en palabras enteras, tambien con tildes. */
function find(text: string, clue: string): string | undefined {
  return new RegExp(`(?<!${LETTER})(?:${clue})(?!${LETTER})`, "iu").exec(text)?.[0].trim();
}

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function shorten(text: string, limit: number): string {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit).replace(/\s+\S*$/, "")}...`;
}

/** Version basica de la skill de tickets: que dice ya la peticion y que falta. */
export function readTicket(
  text: string,
  checks: Check[],
  greeting: string,
  words: Dictionary["system"]["ticket"],
): Outcome {
  const body = text.trim().replace(new RegExp(`^(?:${greeting})+`, "iu"), "");
  const first = body.split(/(?<=[.!?])\s+|\n/)[0] ?? "";
  const found = checks.map((check) => ({ ...check, quote: find(body, check.clue) }));
  const said = found.flatMap(({ label, quote }) => (quote ? [`${label}: «${quote}»`] : []));
  const missing = found.flatMap(({ ask, quote }) => (quote ? [] : [ask]));
  return {
    resultTitle: shorten(capital(first.replace(/[.\s]+$/, "")), 90),
    result: [
      ...(said.length > 0 ? [{ label: words.said, items: said }] : []),
      { label: words.ask, items: missing.length > 0 ? missing : [words.ready] },
    ],
  };
}

/** Una coletilla como "no?" cierra una afirmacion, no abre una pregunta. */
const TAG = /,?\s*(?:¿(?:no|verdad|sí|vale|ok)\?|\b(?:right|ok|yes)\?)$/iu;

/** Version basica de la skill de reuniones: reparte cada frase, sin reescribirla. */
export function readMeeting(
  text: string,
  clues: MeetingClues,
  words: Dictionary["system"]["meeting"],
): Outcome {
  const groups = { decision: [], task: [], blocker: [], question: [] } as Record<
    "decision" | "task" | "blocker" | "question",
    string[]
  >;

  for (const line of text.split("\n")) {
    // Fuera las marcas de tiempo que ponen las transcripciones.
    const clean = line.replace(/^\s*[[(]?\d{1,2}:\d{2}(?::\d{2})?[\])]?\s*/, "").trim();
    const [, name, said] = /^([\p{L}][\p{L} .]{0,30}):\s*(.+)$/u.exec(clean) ?? [];
    for (const part of (said ?? clean).split(/(?<=[.!?])\s+/)) {
      const phrase = part.replace(TAG, "").trim();
      if (phrase.split(/\s+/).length < 3) continue;
      const sentence = capital(/[.!?]$/.test(phrase) ? phrase : `${phrase}.`);

      if (phrase.endsWith("?")) groups.question.push(sentence);
      else if (find(phrase, clues.blocker)) groups.blocker.push(sentence);
      else if (find(phrase, clues.task)) {
        // "Hay que" no dice quien: eso es justo lo que la skill reclama.
        const owner = find(phrase, clues.open) ? undefined : name;
        const date = find(phrase, clues.date);
        groups.task.push(
          [
            sentence,
            owner ? fill(words.owner, { name: owner }) : words.noOwner,
            date ? fill(words.due, { date }) : words.noDue,
          ].join(" "),
        );
      } else if (find(phrase, clues.decision)) groups.decision.push(sentence);
    }
  }

  const result = [
    { label: words.decisions, items: groups.decision },
    { label: words.tasks, items: groups.task },
    { label: words.blockers, items: groups.blocker },
    { label: words.questions, items: groups.question },
  ].filter((group) => group.items.length > 0);

  return result.length > 0
    ? { resultTitle: words.title, result }
    : { resultTitle: words.none, result: [{ label: words.tip, items: [] }] };
}
