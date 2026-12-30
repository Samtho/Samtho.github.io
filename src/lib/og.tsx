import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

export const ogSize = { width: 1200, height: 630 };

/** Los tokens de globals.css en hexadecimal: aqui no se puede usar oklch. */
const COLOR = { ink: "#0f1828", mist: "#f0f4fc", echo: "#bcd2f9", blue: "#0e3685", deep: "#0a2560" };

/** La senal de la portada, ya limpia. */
function wave(shift: number): string {
  const points: string[] = [];
  for (let x = 0; x <= 1200; x += 6) {
    const at = x / 1200;
    const y = 85 + 62 * Math.sin(Math.PI * at) ** 0.7 * Math.sin(at * Math.PI * 9 + shift);
    points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return points.join("");
}

/** Imagen de vista previa al compartir el enlace. */
export function ogImage(locale: Locale): ImageResponse {
  const { hero, meta } = getDictionary(locale);
  const [name, role, apps] = meta.previewLines;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: COLOR.ink,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "68px 80px 0",
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1.14,
            letterSpacing: -3,
          }}
        >
          <div style={{ display: "flex" }}>{name}</div>
          <div style={{ display: "flex" }}>{role}</div>
          <div style={{ display: "flex", gap: 20 }}>
            <span>{apps}</span>
            <span style={{ color: COLOR.blue }}>{hero.mark}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", backgroundColor: COLOR.mist, padding: "18px 0 34px" }}>
          <svg width="1200" height="170" viewBox="0 0 1200 170">
            <path d={wave(0.9)} fill="none" stroke={COLOR.echo} strokeWidth="4" />
            <path d={wave(0)} fill="none" stroke={COLOR.blue} strokeWidth="7" />
          </svg>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 80px 0", fontSize: 28, color: COLOR.deep }}>
            <span>samtho.github.io</span>
            <span>{profile.location[locale]}</span>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
