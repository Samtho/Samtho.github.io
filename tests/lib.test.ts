import { existsSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { demos } from "@/data/demos";
import { mapNodes } from "@/data/map";
import { COMPETENCY_TAGS, findConfidentialTerms } from "@/data/schema";
import { timeline } from "@/data/timeline";
import { locales } from "@/i18n/config";
import en from "@/i18n/dictionaries/en.json";
import es from "@/i18n/dictionaries/es.json";
import { getDictionary } from "@/i18n/getDictionary";
import { entryRange, formatRange } from "@/lib/date";
import { buildSegments, centerOf, toMonth, tune } from "@/lib/dial";
import { sendMessage } from "@/lib/form";
import { buildMetadata, personJsonLd } from "@/lib/metadata";
import { fill } from "@/lib/text";
import { appViews, evidence, stations } from "@/lib/view";
import { dataModules, walk } from "./helpers";

const NOW = toMonth("2026-12");
const segments = buildSegments(timeline, NOW);

describe("dial: reparto del tiempo", () => {
  it("cubre de la primera etapa a hoy sin huecos ni solapes", () => {
    expect(segments[0]?.from).toBe(toMonth("2013-07"));
    expect(segments.at(-1)?.to).toBe(NOW);
    segments.slice(1).forEach((segment, index) => {
      expect(segment.from, segment.id).toBe((segments[index]?.to ?? 0) + 1);
    });
  });

  it("cada empleo tiene su tramo, una sola vez", () => {
    const ids = segments.map((segment) => segment.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const job of timeline.filter((entry) => entry.kind === "work")) {
      expect(ids).toContain(job.id);
    }
  });

  it("el master suena entre los dos ultimos empleos", () => {
    const { index } = tune(toMonth("2025-11"), segments);
    expect(segments[index]?.id).toBe("inesdi-master-business-analytics-ia");
  });

  it("si dos empleos comparten mes, manda el que empieza", () => {
    const { index } = tune(toMonth("2019-09"), segments);
    expect(segments[index]?.id).toBe("ntt-data-product-manager");
  });

  it("todos los tramos encuentran su ficha", () => {
    expect(stations(segments, "es", "hoy")).toHaveLength(segments.length);
  });
});

describe("dial: claridad de la senal", () => {
  it("es total en el centro de cada etapa y al llegar a hoy", () => {
    segments.forEach((_, index) => {
      const heard = tune(centerOf(index, segments), segments);
      expect(heard.index).toBe(index);
      expect(heard.clarity).toBeGreaterThan(0.95);
    });
    expect(tune(NOW, segments).clarity).toBe(1);
  });

  it("baja en la frontera entre dos etapas", () => {
    for (const segment of segments.slice(1)) {
      expect(tune(segment.from, segments).clarity, segment.id).toBeLessThan(0.6);
    }
  });

  it("nunca se sale de 0 a 1, tampoco fuera del dial ni en fracciones", () => {
    for (let month = segments[0]!.from - 5; month <= NOW + 5; month += 0.25) {
      const { clarity, index } = tune(month, segments);
      expect(clarity).toBeGreaterThanOrEqual(0);
      expect(clarity).toBeLessThanOrEqual(1);
      expect(segments[index]).toBeDefined();
    }
  });
});

describe("dial: estudios en paralelo", () => {
  const views = stations(segments, "es", "hoy");
  const studiesOf = (id: string) => views.find((view) => view.id === id)?.studies;

  it("el MBA de 2021 a 2023 aparece en las dos etapas que cruza", () => {
    expect(studiesOf("ntt-data-scrum-master")).toEqual(["MBA en Transformación Digital"]);
    expect(studiesOf("ntt-data-agile-lead")).toContain("MBA en Transformación Digital");
  });

  it("una etapa de estudio no se anuncia a si misma", () => {
    expect(studiesOf("inesdi-master-business-analytics-ia")).toEqual([]);
  });
});

describe("trayectoria completa", () => {
  it("todo puesto y toda formacion tienen algo que contar", () => {
    for (const entry of timeline.filter((item) => item.kind !== "certification")) {
      expect(entry.summary, entry.id).toBeDefined();
    }
  });

  it("toda certificacion dice quien la emite", () => {
    for (const entry of timeline.filter((item) => item.kind === "certification")) {
      expect(entry.org, entry.id).toBeTruthy();
    }
  });

  it("cada imagen de certificado existe en public", () => {
    const images = timeline.flatMap((entry) => entry.certificate?.src ?? []);
    expect(images.length).toBeGreaterThan(0);
    for (const src of images) {
      expect(existsSync(new URL(`../public${src}`, import.meta.url)), src).toBe(true);
    }
  });

  it("una certificacion con caducidad ensenia su periodo", () => {
    const base = { kind: "certification", start: "2025" } as const;
    expect(entryRange({ ...base, end: "2026" }, "es", "hoy")).toBe("2025 a 2026");
    expect(entryRange({ ...base, end: null }, "es", "hoy")).toBe("2025");
  });
});

describe("mapa de Product Manager", () => {
  it("no repite partes ni coloca dos en el mismo sitio", () => {
    expect(new Set(mapNodes.map((node) => node.id)).size).toBe(mapNodes.length);
    expect(new Set(mapNodes.map((node) => `${node.x},${node.y}`)).size).toBe(mapNodes.length);
  });
});

describe("formulario de contacto", () => {
  const message = { name: "Ana", email: "ana@example.com", message: "Hola" };
  const reply = (body: unknown, status = 200) =>
    vi.fn<typeof fetch>(async () => new Response(JSON.stringify(body), { status }));

  it("sin clave no envia nada y lo dice", async () => {
    const send = reply({ success: true });
    expect(await sendMessage(message, undefined, send)).toBe("unconnected");
    expect(send).not.toHaveBeenCalled();
  });

  it("manda la clave y lo que escribio la persona", async () => {
    const send = reply({ success: true });
    expect(await sendMessage(message, "clave", send)).toBe("sent");
    const body = JSON.parse(String(send.mock.calls[0]?.[1]?.body));
    expect(body).toMatchObject({ access_key: "clave", ...message });
  });

  it("solo da por enviado lo que el servicio confirma", async () => {
    expect(await sendMessage(message, "clave", reply({ success: false }))).toBe("failed");
    expect(await sendMessage(message, "clave", reply({ success: true }, 500))).toBe("failed");
    expect(await sendMessage(message, "clave", reply("no es un objeto"))).toBe("failed");
    const offline = vi.fn<typeof fetch>(async () => {
      throw new TypeError("sin red");
    });
    expect(await sendMessage(message, "clave", offline)).toBe("failed");
  });
});

describe("pruebas de cada competencia", () => {
  it.each(locales)("en %s todas tienen al menos un sitio donde se vivio", (locale) => {
    const items = evidence(locale, getDictionary(locale));
    expect(items.map((item) => item.tag).sort()).toEqual([...COMPETENCY_TAGS].sort());
    for (const item of items) {
      expect(item.lived.length, item.tag).toBeGreaterThan(0);
      expect(item.description, item.tag).not.toBe("");
    }
  });

  // Criterio de Sam: el relato va de producto, la agilidad acompania.
  it("empieza por producto y deja la agilidad al final", () => {
    const tags = evidence("es", getDictionary("es")).map((item) => item.tag);
    expect(tags[0]).toBe("strategy");
    expect(tags.at(-1)).toBe("agile");
  });
});

describe("apps", () => {
  // Sam retiro Umbral: Jano cuenta lo mismo y esta mas completo.
  it("Umbral ya no sale", () => {
    expect(appViews("es").map((app) => app.id)).not.toContain("umbral");
  });
});

describe("ejemplos de las skills", () => {
  it("no mencionan a ningun empleador ni cliente", () => {
    walk(demos, (leaf) => {
      if (typeof leaf === "string") expect(findConfidentialTerms(leaf)).toEqual([]);
    });
  });
});

describe("textos", () => {
  // Regla de Sam: ni raya larga ni coma pegada detras de "y" o "e".
  it("no llevan raya larga ni coma detras de y", () => {
    const sources = [...dataModules, { file: "es.json", value: es }, { file: "en.json", value: en }];
    for (const { file, value } of sources) {
      walk(value, (leaf, path) => {
        if (typeof leaf !== "string") return;
        expect(leaf, `${file} en ${path}`).not.toMatch(/\u2014/);
        expect(leaf, `${file} en ${path}`).not.toMatch(/(^|\s)[ye],/i);
      });
    }
  });

  // Tampoco antes: ", y" es una muletilla de la IA. Solo aplica al espanol.
  it("en espanol no llevan coma delante de y ni de e", () => {
    const sources = [...dataModules, { file: "es.json", value: { es } }];
    for (const { file, value } of sources) {
      walk(value, (leaf, path) => {
        if (typeof leaf !== "string" || !/(^|\.)es(\.|$)/.test(path)) return;
        expect(leaf, `${file} en ${path}`).not.toMatch(/,\s+[ye]\s/i);
      });
    }
  });

  it("los rangos de fechas se leen como una frase", () => {
    expect(formatRange("2026-02", null, "es", "hoy")).toBe("feb 2026 a hoy");
    expect(formatRange("2007", "2013", "en", "today")).toBe("2007 to 2013");
  });

  it("fill cambia los huecos y respeta los que no conoce", () => {
    expect(fill("{a} y {b}", { a: 1 })).toBe("1 y {b}");
  });
});

describe("vista previa y buscadores", () => {
  it.each(locales)("%s lleva titulo, descripcion corta e imagen propia", (locale) => {
    const meta = buildMetadata(locale);
    expect(String(meta.description).length).toBeLessThanOrEqual(165);
    const images = meta.openGraph?.images as Array<{ url: string }>;
    expect(images[0]?.url).toBe(locale === "es" ? "/og.png" : "/en/og.png");
    // La vista previa jamas puede apuntar a la maquina de desarrollo.
    expect(String(meta.metadataBase)).toBe("https://samtho.github.io/");
    const person = JSON.parse(personJsonLd(locale));
    expect(person).toMatchObject({ name: "Samuel Ortega", worksFor: { name: "Giunti Psychometrics" } });
    expect(person.knowsAbout).toHaveLength(COMPETENCY_TAGS.length);
    expect(person.hasCredential.length).toBeGreaterThan(5);
  });
});
