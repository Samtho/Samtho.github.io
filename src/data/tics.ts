import { z } from "zod";
import { ticSchema, type Tic } from "./schema";

/**
 * Costumbres de escritura que delatan un texto de IA sin revisar. Es una parte
 * de la lista que usa la skill de escritura de Sam, que a su vez se apoya en la
 * de Lorena Bordonaba (skills-linkedin, licencia MIT).
 *
 * La coma pegada a la "y" solo se busca en espanol.
 * Cada patron es una expresion regular sin limites de palabra: los pone lib/tics.
 * `fixes` son los arreglos que caben en una regla. Si arreglar pide criterio, no
 * hay arreglo: la marca se queda para que decida quien escribe.
 */
export const tics: Tic[] = z.array(ticSchema).parse([
  {
    id: "antithesis",
    label: { es: "No es esto, es lo otro", en: "Not this, but that" },
    tip: { es: "Di directamente lo que sí es.", en: "Say what it is and stop there." },
    patterns: {
      spanish: [
        "no (?:es|son|era|fue|se trata de)\\s[^.!?\\n]{2,80}?,? sino",
        "no (?:es|se trata de)\\s[^.!?\\n]{2,60}[.:;,]\\s*(?:es|se trata de)",
      ],
      english: [
        "(?:is|are|was)(?: not|n['’]t)\\s[^.!?\\n]{2,80}?,? but(?= an? )",
        "(?:it['’]s|this is) not\\s[^.!?\\n]{2,60}[.:;,]\\s*(?:it['’]s|this is)",
      ],
    },
    fixes: {
      spanish: [
        ["no (es|son|era|fue|se trata de)\\s(?!solo|sólo|únicamente|que\\s)[^.!?\\n]{2,80}?,? sino(?! que| también)", "$1"],
        ["no (?:es|se trata de)\\s(?!solo|sólo|únicamente|que\\s)[^.!?\\n]{2,60}[.:;,]\\s*(es|se trata de)", "$1"],
      ],
      english: [
        ["(is|are|was)(?: not|n['’]t)\\s(?!just|only|merely)[^.!?\\n]{2,80}?,? but(?= an? (?:[\\p{L}-]+ )?[\\p{L}-]+[.!?])", "$1"],
        ["(?:it['’]s|this is) not\\s(?!just|only|merely)[^.!?\\n]{2,60}[.:;,]\\s*(it['’]s|this is)", "$1"],
      ],
    },
  },
  {
    id: "dash",
    label: { es: "Guion largo", en: "Em dash" },
    tip: { es: "Cámbialo por un punto o una coma.", en: "Swap it for a full stop or a comma." },
    patterns: { spanish: ["\\u2014"], english: ["\\u2014"] },
    fixes: {
      spanish: [
        ["[ ]*\\u2014[ ]*(?=[.,;:!?])", ""],
        ["(?<=\\S)[ ]*\\u2014[ ]*", ", "],
      ],
      english: [
        ["[ ]*\\u2014[ ]*(?=[.,;:!?])", ""],
        ["(?<=\\S)[ ]*\\u2014[ ]*", ", "],
      ],
    },
  },
  {
    id: "comma",
    label: { es: "Coma pegada a la «y»", en: "Comma glued to «and»" },
    tip: { es: "Casi siempre sobra.", en: "It is almost always spare." },
    patterns: { spanish: [",\\s+[ye](?=\\s)", "[ye],"], english: [] },
    fixes: {
      spanish: [
        [",(?=\\s+[ye]\\s)", ""],
        ["([ye]), ([^,.;:\\n]{1,40}),", "$1 $2"],
        ["([ye]),", "$1"],
      ],
      english: [],
    },
  },
  {
    id: "filler",
    label: { es: "Frase de relleno", en: "Filler phrase" },
    tip: { es: "Bórrala. La frase dice lo mismo.", en: "Delete it. The sentence says the same." },
    patterns: {
      spanish: [
        "en el mundo actual",
        "en la era (?:de la|del) \\p{L}+",
        "hoy en día",
        "es importante (?:destacar|mencionar|señalar)(?: que)?",
        "cabe (?:destacar|mencionar|señalar)(?: que)?",
        "sin (?:lugar a )?dudas?",
        "no es ningún secreto",
        "en (?:definitiva|resumen|conclusión)",
      ],
      english: [
        "in today['’]s (?:[\\p{L}-]+ ){0,2}world",
        "in the (?:age|era) of \\p{L}+",
        "it['’]s (?:important|worth) (?:to note|noting)(?: that)?",
        "at the end of the day",
        "needless to say",
        "in (?:conclusion|summary)",
      ],
    },
    fixes: {
      spanish: [
        [", (?:en el mundo actual|en la era (?:de la|del) \\p{L}+|sin (?:lugar a )?dudas?|en (?:definitiva|resumen|conclusión)), ", " "],
        ["(?<=^|[.!?:\\n]\\s*)(?:en el mundo actual|en la era (?:de la|del) \\p{L}+|sin (?:lugar a )?dudas?|en (?:definitiva|resumen|conclusión)), ?", ""],
        [", (?:en el mundo actual|en la era (?:de la|del) \\p{L}+|sin (?:lugar a )?dudas?|en (?:definitiva|resumen|conclusión))(?=[.!?])", ""],
        ["hoy en día", "hoy"],
        ["(?:(?:es importante|cabe) (?:destacar|mencionar|señalar)|no es ningún secreto) que ", ""],
      ],
      english: [
        [", (?:in today['’]s (?:[\\p{L}-]+ ){0,2}world|in the (?:age|era) of \\p{L}+|at the end of the day|needless to say|in (?:conclusion|summary)), ", " "],
        ["(?<=^|[.!?:\\n]\\s*)(?:in today['’]s (?:[\\p{L}-]+ ){0,2}world|in the (?:age|era) of \\p{L}+|at the end of the day|needless to say|in (?:conclusion|summary)), ?", ""],
        [", (?:in today['’]s (?:[\\p{L}-]+ ){0,2}world|in the (?:age|era) of \\p{L}+|at the end of the day|needless to say|in (?:conclusion|summary))(?=[.!?])", ""],
        ["it['’]s (?:important to note|worth noting) that ", ""],
      ],
    },
  },
  {
    id: "reveal",
    label: { es: "Redoble de tambor", en: "Drum roll" },
    tip: { es: "Cuenta el dato sin anunciarlo.", en: "Give the fact without announcing it." },
    patterns: {
      spanish: [
        "¿(?:el resultado|la clave|lo mejor|el secreto)\\?",
        "y lo mejor de todo",
        "(?:esto|que) lo cambia todo",
        "un antes y un después",
      ],
      english: [
        "the (?:result|key|best part|secret)\\?",
        "here['’]s the (?:thing|kicker)",
        "(?:this|that) changes everything",
        "game[- ]changer",
      ],
    },
    fixes: {
      spanish: [
        ["¿(?:el resultado|la clave|lo mejor|el secreto)\\? ?", ""],
        ["(?<=^|[.!?:\\n]\\s*)y lo mejor de todo[,:] ?", ""],
      ],
      english: [
        ["(?<=^|[.!?:\\n]\\s*)the (?:result|key|best part|secret)\\? ?", ""],
      ],
    },
  },
  {
    id: "inflated",
    label: { es: "Palabra inflada", en: "Inflated word" },
    tip: { es: "Usa la palabra de todos los días.", en: "Use the everyday word." },
    patterns: {
      spanish: [
        "potenci(?:ar|an|ando|amos)",
        "(?<!(?:la|una|su|gran|alta|de) )potencia(?= (?:tu|tus|el|la|los|las|su|sus) )",
        "desbloque(?:a|ar|an|ando)",
        "sinergias?",
        "ecosistemas?",
        "robust[oa]s?",
        "revolucionari[oa]s?",
        "empoder(?:a|ar|an|ando|amiento)",
        "sumérgete",
        "paradigmas?",
        "disruptiv[oa]s?",
        "crucial(?:es)?",
      ],
      english: [
        "leverag(?:e|es|ing)",
        "unlock(?:s|ing)?",
        "synerg(?:y|ies)",
        "ecosystems?",
        "robust",
        "revolutionary",
        "empower(?:s|ing|ment)?",
        "delv(?:e|es|ing)",
        "seamless(?:ly)?",
        "paradigms?",
        "disruptive",
        "crucial",
      ],
    },
    fixes: {
      spanish: [
        ["potenciar", "mejorar"],
        ["(?<!(?:la|una|su|gran|alta|de) )potencia(?= (?:tu|tus|el|la|los|las|su|sus) )", "mejora"],
        ["potencian", "mejoran"],
        ["potenciando", "mejorando"],
        ["potenciamos", "mejoramos"],
        ["desbloquea", "consigue"],
        ["desbloquear", "conseguir"],
        ["desbloquean", "consiguen"],
        ["desbloqueando", "consiguiendo"],
        ["sinergia", "colaboración"],
        ["sinergias", "colaboraciones"],
        ["ecosistema", "entorno"],
        ["ecosistemas", "entornos"],
        ["robust([oa]s?)", "sólid$1"],
        ["(?:revolucionari|disruptiv)([oa]s?)", "nuev$1"],
        ["empodera", "ayuda"],
        ["empoderar", "ayudar"],
        ["empoderan", "ayudan"],
        ["empoderando", "ayudando"],
        ["empoderamiento", "apoyo"],
        ["sumérgete", "entra"],
        ["paradigma", "modelo"],
        ["paradigmas", "modelos"],
        ["crucial", "importante"],
        ["cruciales", "importantes"],
      ],
      english: [
        ["leverage", "use"],
        ["leverages", "uses"],
        ["leveraging", "using"],
        ["unlock", "open up"],
        ["unlocks", "opens up"],
        ["unlocking", "opening up"],
        ["synergy", "collaboration"],
        ["synergies", "collaborations"],
        ["ecosystem", "environment"],
        ["ecosystems", "environments"],
        ["robust", "solid"],
        ["revolutionary|disruptive", "new"],
        ["empower", "help"],
        ["empowers", "helps"],
        ["empowering", "helping"],
        ["empowerment", "support"],
        ["delve", "look"],
        ["delves", "looks"],
        ["delving", "looking"],
        ["seamless", "smooth"],
        ["seamlessly", "smoothly"],
        ["paradigm", "model"],
        ["paradigms", "models"],
        ["crucial", "necessary"],
      ],
    },
  },
  {
    id: "honest",
    label: { es: "Sinceridad anunciada", en: "Announced sincerity" },
    tip: { es: "Anunciarla la hace sonar falsa.", en: "Announcing it makes it sound fake." },
    patterns: {
      spanish: [
        "seamos (?:honestos|sinceros)",
        "te voy a ser sincer[oa]",
        "(?:esto )?no lo cuenta nadie",
        "confesión:",
      ],
      english: ["let['’]s be honest", "i['’]ll be honest", "nobody talks about", "confession:"],
    },
    fixes: {
      spanish: [
        ["(?<=^|[.!?:\\n]\\s*)(?:seamos (?:honestos|sinceros)|te voy a ser sincer[oa]|confesión)[:,.] ?", ""],
      ],
      english: [
        ["(?<=^|[.!?:\\n]\\s*)(?:let['’]s be honest|i['’]ll be honest|confession)[:,.] ?", ""],
      ],
    },
  },
  {
    id: "staccato",
    label: { es: "Ritmo a martillazos", en: "Hammered rhythm" },
    tip: { es: "Une las frases, como al hablar.", en: "Join the sentences, as in speech." },
    patterns: {
      spanish: ["sin [^.\\n]{2,30}\\. sin [^.\\n]{2,30}\\.(?: solo [^.\\n]{2,30}\\.)?"],
      english: ["no [^.\\n]{2,30}\\. no [^.\\n]{2,30}\\.(?: just [^.\\n]{2,30}\\.)?"],
    },
    fixes: {
      spanish: [
        ["sin ([^.\\n]{2,30})\\. sin ([^.\\n]{2,30})\\. solo ([^.\\n]{2,30})\\.", "sin $1 ni $2, solo $3."],
        ["sin ([^.\\n]{2,30})\\. sin ([^.\\n]{2,30})\\.", "sin $1 ni $2."],
      ],
      english: [
        ["no ([^.\\n]{2,30})\\. no ([^.\\n]{2,30})\\. just ([^.\\n]{2,30})\\.", "no $1 or $2, just $3."],
        ["no ([^.\\n]{2,30})\\. no ([^.\\n]{2,30})\\.", "no $1 or $2."],
      ],
    },
  },
]);

/** Un texto cargado de tics, para que haya algo que limpiar al llegar. */
export const ticSample = {
  es: "En el mundo actual, la inteligencia artificial no es una herramienta, sino un nuevo paradigma. Seamos honestos: potenciar a tu equipo es crucial. Sin reuniones eternas. Sin fricciones. Solo resultados. ¿La clave? Un ecosistema robusto.",
  en: "In today's digital world, artificial intelligence is not a tool, but a new paradigm. Let's be honest: empowering your team is crucial. No endless meetings. No friction. Just results. The key? A robust ecosystem.",
};
