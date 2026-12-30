import { describe, expect, it } from "vitest";
import { getDictionary } from "@/i18n/getDictionary";
import { barcode } from "@/lib/barcode";
import { badgeView } from "@/lib/view";

const at = (year: number, month: number) => year * 12 + month - 1;

describe("carnet", () => {
  it("cuenta la experiencia desde el primer trabajo", () => {
    const { rows, number } = badgeView("es", getDictionary("es").badge, at(2026, 12));
    expect(rows.map((row) => row.value)).toEqual(["Producto", "13 años", "Madrid"]);
    // El numero solo va bajo el codigo de barras.
    expect(number).toBe("SO-2013");
  });

  it("no suma el anio hasta que se cumple", () => {
    const years = (now: number) => badgeView("en", getDictionary("en").badge, now).rows[1]?.value;
    expect(years(at(2027, 6))).toBe("13 years");
    expect(years(at(2027, 7))).toBe("14 years");
  });
});

describe("codigo de barras", () => {
  it("cada caracter lleva cinco barras, con el de apertura y el de cierre", () => {
    const { bars, width } = barcode("SO-2013");
    expect(bars).toHaveLength(9 * 5);
    // Seis elementos estrechos, tres anchos de tres y un hueco entre caracteres.
    expect(width).toBe(9 * 15 + 8);
  });

  it("avisa si le falta un caracter, en vez de pintar un codigo falso", () => {
    expect(() => barcode("X")).toThrow(/no conoce/);
  });
});
