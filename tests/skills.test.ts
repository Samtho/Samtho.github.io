import { describe, expect, it } from "vitest";
import { demos } from "@/data/demos";
import { requests, SPRINT_DAYS } from "@/data/sprint";
import { locales } from "@/i18n/config";
import en_ from "@/i18n/dictionaries/en.json";
import es_ from "@/i18n/dictionaries/es.json";
import { readMeeting, readTicket } from "@/lib/basic";
import { plan, rank, score } from "@/lib/sprint";
import { cleanTics, findTics, pieces, REWRITE_AT, worstParagraph } from "@/lib/tics";
import { clueViews, ticViews } from "@/lib/view";

const es = ticViews("es").rules;
const en = ticViews("en").rules;
const ids = (text: string, rules = es) => findTics(text, rules).map((hit) => hit.id);

describe("detector de tics", () => {
  it.each(locales)("%s: el ejemplo va cargado y sale limpio", (locale) => {
    const { rules, sample } = ticViews(locale);
    const loud = findTics(sample, rules);
    expect(worstParagraph(sample, loud)).toBeGreaterThanOrEqual(REWRITE_AT);
    expect(findTics(cleanTics(sample, rules), rules)).toEqual([]);
  });

  it("no marca trozos de otras palabras ni texto normal", () => {
    expect(ids("El potencial del equipo es alto. No es tarde.")).toEqual([]);
    expect(ids("The robustness test passed. It is not late.", en)).toEqual([]);
    expect(ids("")).toEqual([]);
  });

  it("entiende mayusculas, tildes, saltos de linea y guion largo", () => {
    expect(ids("SINERGIA\nHoy en día")).toEqual(["inflated", "filler"]);
    expect(ids("Una idea \u2014 otra")).toEqual(["dash"]);
    expect(ids("Leo, y escribo")).toEqual(["comma"]);
    expect(ids("Leo y, a veces, escribo")).toEqual(["comma"]);
  });

  it("dos reglas nunca marcan lo mismo y los trozos rehacen el texto", () => {
    const text = "No es un ecosistema robusto, sino un paradigma.";
    const hits = findTics(text, es);
    hits.slice(1).forEach((hit, index) => {
      expect(hit.from).toBeGreaterThanOrEqual(hits[index]!.to);
    });
    expect(pieces(text, hits).map((piece) => piece.text).join("")).toBe(text);
  });

  it("mide por parrafo: repartidos se toleran", () => {
    const text = "Es crucial.\nEs robusto.\nHay sinergia.";
    expect(worstParagraph(text, findTics(text, es))).toBe(1);
  });

  it("un texto largo y repetitivo no lo atasca", () => {
    const text = "no es a b c ".repeat(125);
    const start = performance.now();
    findTics(text, es);
    findTics(text, en);
    expect(performance.now() - start).toBeLessThan(150);
  });
});

describe("limpiar un texto propio", () => {
  it.each([
    ["En el mundo actual, vender cuesta.", "Vender cuesta."],
    ["Esto, sin duda, funciona.", "Esto funciona."],
    ["No es una app, sino un sistema.", "Es un sistema."],
    ["Leo y, a veces, escribo.", "Leo y a veces escribo."],
    ["Una idea \u2014 la mejor.", "Una idea, la mejor."],
    ["Sinergias entre equipos.", "Colaboraciones entre equipos."],
    ["Uno.\n\nEn resumen, dos.", "Uno.\n\nDos."],
  ])("%s", (before, after) => {
    expect(cleanTics(before, es)).toBe(after);
  });

  it.each([
    "No es solo un producto, sino también un servicio.",
    "La potencia del motor no cambia.",
    "Muy bien, muy, muy bien.",
    "Cabe destacar la labor del equipo.",
    "Un texto normal, con sus comas.",
    "",
  ])("no toca lo que pide criterio: %s", (text) => {
    expect(cleanTics(text, es)).toBe(text);
  });

  it("en ingles no confunde un but cualquiera", () => {
    const text = "It is not ready, but we will ship.";
    expect(cleanTics(text, en)).toBe(text);
    expect(findTics(text, en)).toEqual([]);
  });

  it("limpiar dos veces da lo mismo", () => {
    for (const { rules, sample } of locales.map(ticViews)) {
      const once = cleanTics(sample, rules);
      expect(cleanTics(once, rules)).toBe(once);
    }
  });

  it("un texto de 5000 letras no lo atasca", () => {
    const text = "no es a, b y c sin d ".repeat(238);
    const start = performance.now();
    cleanTics(text, es);
    expect(performance.now() - start).toBeLessThan(400);
  });
});

describe("version basica de la skill de tickets", () => {
  const { checks, greeting } = clueViews("es");
  const words = es_.system.ticket;

  it("quita el saludo, cita lo que ya dice y pregunta el resto", () => {
    const { resultTitle, result } = readTicket(
      "Hola equipo, el informe sale vacío desde el lunes.",
      checks,
      greeting,
      words,
    );
    expect(resultTitle).toBe("El informe sale vacío desde el lunes");
    expect(result[0]?.items).toEqual(["Dónde: «informe»", "Desde cuándo: «desde el lunes»"]);
    expect(result[1]?.items).toHaveLength(checks.length - 2);
  });

  it("si no dice nada, pregunta todo", () => {
    const { result } = readTicket("no funciona", checks, greeting, words);
    expect(result).toEqual([{ label: words.ask, items: checks.map((check) => check.ask) }]);
  });

  it("un titulo larguisimo se corta en una palabra", () => {
    const { resultTitle } = readTicket("palabra ".repeat(60), checks, greeting, words);
    expect(resultTitle.length).toBeLessThanOrEqual(93);
    expect(resultTitle).toMatch(/palabra\.\.\.$/);
  });
});

describe("version basica de la skill de reuniones", () => {
  const read = (text: string) => {
    const { result } = readMeeting(text, clueViews("es").meeting, es_.system.meeting);
    return Object.fromEntries(result.map((group) => [group.label, group.items]));
  };

  it("reparte la reunion de ejemplo", () => {
    const sample = demos.find((demo) => demo.id === "meeting")!.before.map((line) => line.es);
    expect(read(sample.join("\n"))).toMatchObject({
      Decisiones: ["Entonces publicamos el jueves."],
      Tareas: ["Lo pido yo mañana. Responsable: Ana. Fecha: mañana."],
    });
  });

  it("reclama responsable y fecha cuando faltan", () => {
    expect(read("Luis: hay que avisar a soporte.").Tareas).toEqual([
      "Hay que avisar a soporte. Falta responsable. Falta fecha.",
    ]);
  });

  it("separa bloqueos y preguntas, sin las marcas de tiempo", () => {
    expect(read("[00:12] Marta: ¿Quién habla con el cliente? No podemos cerrar hasta que firmen.")).toEqual({
      Bloqueos: ["No podemos cerrar hasta que firmen."],
      "Preguntas abiertas": ["¿Quién habla con el cliente?"],
    });
  });

  it.each([
    [es_.system.meeting, "es"],
    [en_.system.meeting, "en"],
  ] as const)("la pista del campo vacio funciona tal cual", (words, locale) => {
    const { result } = readMeeting(words.placeholder, clueViews(locale).meeting, words);
    expect(result.map((group) => group.label)).toEqual([words.decisions, words.tasks]);
  });

  it("si no encuentra nada, dice como probar", () => {
    const words = es_.system.meeting;
    const { resultTitle } = readMeeting("qué tal todo por ahí", clueViews("es").meeting, words);
    expect(resultTitle).toBe(words.none);
  });
});

describe("juego del sprint", () => {
  it("ordena por lo que cuesta esperar entre los dias", () => {
    const scores = rank(requests).map(score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(rank(requests)[0]?.id).toBe("legal");
  });

  it("lo que entra cabe y lo vistoso se queda fuera", () => {
    const chosen = plan(requests, SPRINT_DAYS);
    const days = requests.filter((item) => chosen.includes(item.id));
    expect(days.reduce((total, item) => total + item.days, 0)).toBeLessThanOrEqual(SPRINT_DAYS);
    expect(chosen).toEqual(["legal", "payment", "accents"]);
  });

  it("si algo no cabe, prueba con lo siguiente", () => {
    const base = { value: 1, urgency: 1, risk: 1 };
    const items = [
      { ...base, id: "big", days: 9, value: 8, urgency: 8, risk: 8 },
      { ...base, id: "small", days: 2 },
    ];
    expect(plan(items, 5)).toEqual(["small"]);
    expect(plan(items, 1)).toEqual([]);
  });
});
