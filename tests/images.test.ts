import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { timeline } from "@/data/timeline";

describe("foto y logos", () => {
  it("existen en public", () => {
    const files = [profile.photo, ...timeline.flatMap((entry) => entry.orgLogo?.src ?? [])];
    expect(files.filter((file) => !existsSync(`public${file}`))).toEqual([]);
  });

  it("ninguna etapa, titulo ni certificado se queda sin logo", () => {
    const missing = timeline.filter((entry) => !entry.orgLogo);
    expect(missing.map((entry) => entry.id)).toEqual([]);
  });
});
