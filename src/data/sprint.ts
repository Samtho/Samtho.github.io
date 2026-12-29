import { z } from "zod";
import { requestSchema, type Request } from "./schema";

/** Dias que caben en el sprint del juego. */
export const SPRINT_DAYS = 10;

/**
 * Peticiones para una app de cine que no existe. Los valores van de 1 a 8 y
 * se suman para saber cuanto cuesta esperar.
 */
export const requests: Request[] = z.array(requestSchema).parse([
  {
    id: "ai",
    name: { es: "Recomendar películas con IA", en: "Recommend films with AI" },
    voice: { es: "El director: la vi en otra app, la quiero ya.", en: "The director: I saw it in another app, I want it now." },
    why: {
      es: "Vale mucho, pero ocupa el sprint entero. Antes la probaría con un prototipo.",
      en: "Worth a lot, but it fills the whole sprint. I would test it with a prototype first.",
    },
    days: 9,
    value: 8,
    urgency: 2,
    risk: 3,
  },
  {
    id: "payment",
    name: { es: "El pago falla en iPhone", en: "Payment fails on iPhone" },
    voice: { es: "Soporte: ya van varias quejas esta semana.", en: "Support: several complaints already this week." },
    why: { es: "Cada día que pasa se pierden ventas.", en: "Every day that passes loses sales." },
    days: 3,
    value: 8,
    urgency: 8,
    risk: 5,
  },
  {
    id: "dark",
    name: { es: "Modo oscuro", en: "Dark mode" },
    voice: { es: "Redes: lo piden en todos los comentarios.", en: "Social: they ask for it in every comment." },
    why: {
      es: "Se pide mucho y cambia poco lo que la gente hace en la app.",
      en: "Many ask for it and it barely changes what people do in the app.",
    },
    days: 5,
    value: 3,
    urgency: 1,
    risk: 1,
  },
  {
    id: "legal",
    name: { es: "Cambiar el texto legal", en: "Change the legal copy" },
    voice: { es: "Legal: el nuevo entra en vigor en dos semanas.", en: "Legal: the new one takes effect in two weeks." },
    why: { es: "Poco trabajo y una fecha que no se mueve.", en: "Little work and a date that will not move." },
    days: 2,
    value: 3,
    urgency: 8,
    risk: 8,
  },
  {
    id: "accents",
    name: { es: "Buscar sin tildes", en: "Search without accents" },
    voice: { es: "Una usuaria: escribo Amelie y no sale nada.", en: "A user: I type Amelie and nothing comes up." },
    why: { es: "Dos días de trabajo y mejora cada búsqueda.", en: "Two days of work and every search improves." },
    days: 2,
    value: 5,
    urgency: 3,
    risk: 2,
  },
]);
