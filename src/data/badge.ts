import { badgeSchema, type Badge } from "./schema";

/**
 * El carnet de "Sobre mi". La experiencia no se escribe aqui: se cuenta desde
 * el primer trabajo de timeline.ts, igual que el anio del numero.
 */
export const badge: Badge = badgeSchema.parse({
  photo: "/samuel-ortega-carnet.webp",
  initials: "SO",
  role: "Product Manager",
  area: { es: "Producto", en: "Product" },
  facts: [
    {
      es: "Llevo el producto del ecommerce global de Giunti Psychometrics",
      en: "I run product for the global ecommerce of Giunti Psychometrics",
    },
    {
      es: "Casi seis años en NTT DATA, con clientes de banca, energía y telecomunicaciones",
      en: "Almost six years at NTT DATA, with banking, energy and telecom clients",
    },
    {
      es: "Máster en Business Analytics e Inteligencia Artificial",
      en: "Master's degree in Business Analytics and Artificial Intelligence",
    },
    {
      es: "Ingeniero de telecomunicaciones",
      en: "Telecommunications engineer",
    },
    {
      es: "Construyo mis propias apps con IA",
      en: "I build my own apps with AI",
    },
  ],
});
