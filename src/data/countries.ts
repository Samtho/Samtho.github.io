import { z } from "zod";
import { countrySchema, type Country } from "./schema";

/**
 * Paises con cuya gente ha trabajado Sam, en el orden en que llegaron, y desde
 * que empresa. Lo cuenta el; no es la lista de mercados de ningun empleador.
 * La silueta de cada uno sale de scripts/world.mjs.
 */
export const countries: Country[] = z.array(countrySchema).parse([
  {
    id: "ve",
    name: { es: "Venezuela", en: "Venezuela" },
    orgs: ["Banco Central de Venezuela", "Inelectra", "Beconsult"],
  },
  {
    id: "cl",
    name: { es: "Chile", en: "Chile" },
    orgs: ["Kupos.cl", "Wultu Consultora ISAP", "Chattigo", "NTT DATA"],
  },
  { id: "in", name: { es: "India", en: "India" }, orgs: ["Kupos.cl"] },
  { id: "pe", name: { es: "Perú", en: "Peru" }, orgs: ["Chattigo", "NTT DATA"] },
  {
    id: "mx",
    name: { es: "México", en: "Mexico" },
    orgs: ["Chattigo", "NTT DATA", "Giunti Psychometrics"],
  },
  { id: "ar", name: { es: "Argentina", en: "Argentina" }, orgs: ["NTT DATA"] },
  { id: "br", name: { es: "Brasil", en: "Brazil" }, orgs: ["NTT DATA"] },
  { id: "co", name: { es: "Colombia", en: "Colombia" }, orgs: ["NTT DATA"] },
  { id: "es", name: { es: "España", en: "Spain" }, orgs: ["Giunti Psychometrics"] },
  { id: "it", name: { es: "Italia", en: "Italy" }, orgs: ["Giunti Psychometrics"] },
]);
