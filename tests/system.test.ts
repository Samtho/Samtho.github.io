import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url));
const manifest = JSON.parse(read("styles/system/system.json").toString()) as {
  kind: string;
  files: Record<string, string>;
};

describe("design system", () => {
  it.each(Object.entries(manifest.files))("%s es la copia instalada, sin retoques", (file, expected) => {
    expect(createHash("sha256").update(read(`styles/system/${file}`)).digest("hex")).toBe(expected);
  });

  it("globals.css no redefine colores ni letra del sistema", () => {
    const css = read("app/globals.css").toString();
    const tokens = [...read("styles/system/tokens.css").toString().matchAll(/^\s+(--[\w-]+):/gm)].map(([, name]) => name);
    const repeated = [...css.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name).filter((name) => tokens.includes(name));
    // El margen crece con el ancho porque la foto ocupa sitio a la izquierda.
    expect([...new Set(repeated)]).toEqual(["--edge"]);
  });
});
