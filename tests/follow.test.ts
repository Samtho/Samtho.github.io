import { describe, expect, it } from "vitest";
import { follow, readProgress, settled, type Spring } from "@/lib/follow";

describe("la foto que acompania", () => {
  it("llega a su sitio y se queda quieta", () => {
    let spring: Spring = { value: 0, speed: 0 };
    for (let frame = 0; frame < 180; frame += 1) spring = follow(spring, 300, 1 / 60);
    expect(settled(spring, 300, 0.2)).toBe(true);
  });

  it("no sale disparada al volver de otra pestana", () => {
    const spring = follow({ value: 0, speed: 0 }, 300, 45);
    expect(spring.value).toBeGreaterThan(0);
    expect(spring.value).toBeLessThan(300);
  });

  it("no esta quieta si pasa por el sitio con velocidad", () => {
    expect(settled({ value: 300, speed: 400 }, 300, 0.2)).toBe(false);
  });

  it("el avance va de 0 a 1, tambien con rebote y sin desplazamiento", () => {
    expect(readProgress(500, 2000, 1000)).toBe(0.5);
    expect(readProgress(-80, 2000, 1000)).toBe(0);
    expect(readProgress(1300, 2000, 1000)).toBe(1);
    expect(readProgress(0, 800, 1000)).toBe(0);
  });
});
