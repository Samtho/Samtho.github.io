import { describe, expect, it } from "vitest";
import { achievements } from "@/data/achievements";
import { capabilities } from "@/data/capabilities";
import { faq } from "@/data/faq";
import { method } from "@/data/method";
import { metrics } from "@/data/metrics";
import { profile } from "@/data/profile";
import { projects, projectsByGroup } from "@/data/projects";
import {
  capabilitySchema,
  COMPETENCY_TAGS,
  faqItemSchema,
  methodStepSchema,
  metricSchema,
  profileSchema,
  projectSchema,
  timelineEntrySchema,
  TODO,
  PENDING,
  dateSchema,
} from "@/data/schema";
import { timeline } from "@/data/timeline";
import { splitFigures } from "@/lib/text";
import { dataModules, walk } from "./helpers";
import { z } from "zod";

// Importar cada archivo ya lo valida, porque llaman a parse al exportar.
// Volver a parsear aqui deja la garantia explicita y falla con un mensaje util.
describe("los datos cumplen su esquema", () => {
  it("profile", () => {
    expect(() => profileSchema.parse(profile)).not.toThrow();
  });

  it("timeline", () => {
    expect(() => z.array(timelineEntrySchema).parse(timeline)).not.toThrow();
  });

  it("projects", () => {
    expect(() => z.array(projectSchema).parse(projects)).not.toThrow();
  });

  it("capabilities", () => {
    expect(() => z.array(capabilitySchema).parse(capabilities)).not.toThrow();
  });

  it("metrics", () => {
    expect(() => z.array(metricSchema).parse(metrics)).not.toThrow();
  });

  it("method", () => {
    expect(() => z.array(methodStepSchema).parse(method)).not.toThrow();
  });

  it("faq", () => {
    expect(() => z.array(faqItemSchema).parse(faq)).not.toThrow();
  });
});

describe("identificadores", () => {
  const collections = [
    ["timeline", timeline],
    ["projects", projects],
    ["capabilities", capabilities],
    ["metrics", metrics],
    ["achievements", achievements],
    ["faq", faq],
    ["method", method],
  ] as const;

  it.each(collections)("%s no repite ningun id", (_name, items) => {
    const ids = items.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cada competencia destacada apunta a un tag distinto", () => {
    const tags = capabilities.map((capability) => capability.tag);
    expect(new Set(tags).size).toBe(tags.length);
  });

  // Si se anade un tag al enum sin describirlo, el filtro existe pero la
  // seccion de competencias se queda coja. Tienen que ir a la par.
  it("hay exactamente una competencia por cada tag del enum", () => {
    const tags = capabilities.map((capability) => capability.tag).sort();
    expect(tags).toEqual([...COMPETENCY_TAGS].sort());
  });
});

describe("logros", () => {
  const figures = (text: string) =>
    splitFigures(text).filter((part) => part.figure).map((part) => part.text);
  // 4.600 y 4,600 son la misma cifra escrita en cada idioma.
  const digits = (text: string) => figures(text).map((figure) => figure.replace(/\D/g, ""));

  it("cada uno resalta al menos una cifra y nada que no lo sea", () => {
    for (const { id, result } of achievements) {
      for (const text of [result.es, result.en]) {
        expect(text.split("*").length % 2, `${id}: asteriscos sin pareja`).toBe(1);
        expect(figures(text).length, id).toBeGreaterThan(0);
        for (const figure of figures(text)) expect(figure, id).toMatch(/^[\d.,]+%?$/);
      }
    }
  });

  it("las cifras son las mismas en los dos idiomas", () => {
    for (const { id, result, how } of achievements) {
      expect(digits(result.en).sort(), id).toEqual(digits(result.es).sort());
      const loose = (text: string) => (text.match(/\d[\d.,]*\d|\d/g) ?? []).map((n) => n.replace(/\D/g, "")).sort();
      expect(loose(how.en), id).toEqual(loose(how.es));
    }
  });

  it("la cifra que se elige es una de las de su frase", () => {
    for (const { id, result, figure } of achievements) {
      for (const locale of ["es", "en"] as const) {
        expect(digits(result[locale]), id).toContain(figure[locale].replace(/\D/g, ""));
      }
    }
  });

  // Las barras y los puntos tienen que cuadrar con lo que dice la frase.
  it("los dibujos no contradicen a la cifra", () => {
    for (const { id, figure, visual } of achievements) {
      const value = Number(figure.en.replace(/[^\d.]/g, ""));
      if (visual.kind === "dots" || visual.kind === "merge") expect(visual.count, id).toBe(value);
      if (visual.kind === "pairs") expect(visual.rows.length, id).toBe(value);
      if (visual.kind !== "bars") continue;
      const total = visual.rows.reduce((sum, row) => sum + row.value, 0);
      const main = visual.rows.find((row) => row.main)?.value;
      expect(main === value || total >= value, id).toBe(true);
      for (const row of visual.rows) expect(row.value, id).toBeLessThanOrEqual(visual.max);
    }
  });

  it("no cuentan nada interno del empleador actual", () => {
    for (const { id, result, how } of achievements) {
      for (const text of [result.es, result.en, how.es, how.en]) {
        expect(text, id).not.toMatch(/giunti|galileo|magento/i);
      }
    }
  });
});

describe("fechas de la timeline", () => {
  const isDate = (value: unknown) => dateSchema.safeParse(value).success;

  it("ninguna entrada termina antes de empezar", () => {
    for (const entry of timeline) {
      if (!isDate(entry.start) || !isDate(entry.end)) continue;

      expect(
        String(entry.end) >= String(entry.start),
        `${entry.id}: ${entry.start} -> ${entry.end}`,
      ).toBe(true);
    }
  });

  // Los roles anidados no pueden salirse del periodo de la organizacion.
  it("los roles anidados caben dentro de su organizacion", () => {
    for (const entry of timeline) {
      for (const role of entry.roles ?? []) {
        if (isDate(entry.start) && isDate(role.start)) {
          expect(
            String(role.start) >= String(entry.start),
            `${entry.id}: un rol empieza antes que la organizacion`,
          ).toBe(true);
        }
        if (isDate(entry.end) && isDate(role.end)) {
          expect(
            String(role.end) <= String(entry.end),
            `${entry.id}: un rol termina despues que la organizacion`,
          ).toBe(true);
        }
      }
    }
  });

  // El esquema documenta que van de mas reciente a mas antiguo, y la UI
  // los va a pintar en ese orden sin volver a ordenarlos.
  it("los roles anidados van de mas reciente a mas antiguo", () => {
    for (const entry of timeline) {
      const starts = (entry.roles ?? []).map((role) => String(role.start));
      const descending = [...starts].sort().reverse();
      expect(starts, entry.id).toEqual(descending);
    }
  });

  it("cada rol anidado termina despues de empezar", () => {
    for (const entry of timeline) {
      for (const role of entry.roles ?? []) {
        if (!isDate(role.start) || !isDate(role.end)) continue;
        expect(
          String(role.end) >= String(role.start),
          `${entry.id}: ${role.start} -> ${role.end}`,
        ).toBe(true);
      }
    }
  });
});

describe("marcador de pendiente", () => {
  // Un TODO escrito de otra forma no aparece en la lista de pendientes
  // y acaba publicado. Tiene que ser siempre el literal exacto.
  it("siempre se escribe con el literal exacto", () => {
    for (const { file, value } of dataModules) {
      walk(value, (leaf, path) => {
        if (typeof leaf !== "string" || !leaf.includes("TODO")) return;
        expect(leaf, `${file} en ${path}`).toBe(TODO);
      });
    }
  });
});

describe("marcadores visibles", () => {
  // La web se publica de verdad: ningun hueco puede llegar a la pagina.
  it("no queda ningun [por definir] en los datos", () => {
    const pendings: string[] = [];

    for (const { file, value } of dataModules) {
      walk(value, (leaf, path) => {
        // includes y no igualdad: el marcador puede ir incrustado en prosa,
        // como en "Trabajo en equipo del máster. [por definir]".
        if (typeof leaf === "string" && leaf.includes(PENDING)) {
          pendings.push(`${file} en ${path}`);
        }
      });
    }

    expect(pendings, pendings.join("\n")).toEqual([]);
  });
});

describe("las apps publicadas", () => {
  /** Toda URL publicada del grupo de apps: la principal y la de cada embed. */
  const publishedUrls = new Set(
    projectsByGroup("apps").flatMap((app) => [
      ...(app.liveUrl && app.liveUrl !== PENDING ? [app.liveUrl] : []),
      ...app.embeds.map((embed) => embed.url),
    ]),
  );

  // Siete apps. Panoplia publica dos URLs.
  it("suman ocho direcciones publicadas", () => {
    expect([...publishedUrls].sort()).toHaveLength(8);
  });

  it("todas apuntan a un sitio propio de Sam", () => {
    for (const url of publishedUrls) {
      expect(url, url).toMatch(/^https:\/\/(samtho\.github\.io|map-posters-five\.vercel\.app)\//);
    }
  });
});
