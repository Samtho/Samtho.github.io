import { describe, expect, it } from "vitest";
import { achievements } from "@/data/achievements";
import { toolGroups } from "@/data/tools";
import { cases } from "@/data/cases";
import { capabilities } from "@/data/capabilities";
import { faq } from "@/data/faq";
import { method } from "@/data/method";
import { countries } from "@/data/countries";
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
    ["countries", countries],
    ["achievements", achievements],
    ["faq", faq],
    ["method", method],
  ] as const;

  it.each(collections)("%s no repite ningun id", (_name, items) => {
    const ids = items.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cada pais del mapa apunta a empresas de la trayectoria", () => {
    const orgs = new Set(timeline.map((entry) => entry.org));
    expect(countries.flatMap((country) => country.orgs).filter((org) => !orgs.has(org))).toEqual([]);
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
  // 4.600 y 4,600 son la misma cifra escrita en cada idioma.
  const digits = (text: string) =>
    (text.match(/\d[\d.,]*\d|\d/g) ?? []).map((figure) => figure.replace(/\D/g, "")).sort();

  it("la cifra grande es solo una cifra", () => {
    for (const { id, figure } of achievements) {
      expect(figure.es, id).toMatch(/^\+?[\d.,]+$/);
      expect(figure.en, id).toMatch(/^\+?[\d.,]+$/);
    }
  });

  it("las cifras son las mismas en los dos idiomas", () => {
    for (const { id, figure, title, how } of achievements) {
      for (const text of [figure, title, how]) expect(digits(text.en), id).toEqual(digits(text.es));
    }
  });

  it("no cuentan nada interno del empleador actual", () => {
    for (const { id, title, place, how } of achievements) {
      for (const text of [title, place, how]) {
        expect(`${text.es} ${text.en}`, id).not.toMatch(/giunti|galileo|magento/i);
      }
    }
  });
});

describe("lo que se cuenta del trabajo actual", () => {
  // Es trabajo de un empleador: solo lo que se ve en internet y como se decidio.
  it("solo lleva las cifras que Sam aprobo y no nombra sistemas", () => {
    // Las que Sam reviso una a una. Cualquier otra tiene que pasar por el.
    const approved = [/\b2026\b/g, /\b200 (carpetas|folders)/g, /\b1 (hora|hour)\b/g];
    for (const item of cases) {
      const texts = [item.name, item.problem, item.work, item.result.value, item.result.label];
      const all = texts.flatMap((text) => [text.es, text.en]).join(" ");
      expect(all).not.toMatch(/galileo|magento/i);
      expect(approved.reduce((text, figure) => text.replace(figure, ""), all), item.id).not.toMatch(/\d|%/);
    }
  });

  it("cada caso usa herramientas que estan en la caja", () => {
    const known = toolGroups.flatMap((group) => group.tools.map((tool) => tool.id));
    for (const item of cases) expect(known, item.id).toEqual(expect.arrayContaining(item.tools));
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
  it("suman siete direcciones publicadas", () => {
    expect([...publishedUrls].sort()).toHaveLength(7);
  });

  it("todas apuntan a un sitio propio de Sam", () => {
    for (const url of publishedUrls) {
      expect(url, url).toMatch(/^https:\/\/(samtho\.github\.io|map-posters-five\.vercel\.app)\//);
    }
  });
});
