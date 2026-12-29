import { z } from "zod";
import { demoSchema, type Demo } from "./schema";

/**
 * Dos antes y despues de las skills. El material es inventado y la pagina lo
 * dice: nada sale de una reunion ni de un ticket real de un empleador.
 */
export const demos: Demo[] = z.array(demoSchema).parse([
  {
    id: "ticket",
    tab: { es: "Una petición suelta", en: "A loose request" },
    before: [
      {
        es: "Oye, el buscador de películas está raro. Escribo Amelie sin tilde y no sale nada. ¿Lo miran cuando puedan?",
        en: "Hey, the film search is acting up. I type Amelie without the accent and nothing comes back. Can you look when you get a chance?",
      },
    ],
    resultTitle: {
      es: "El buscador encuentra títulos con y sin tilde",
      en: "Search finds titles with and without accents",
    },
    result: [
      {
        label: { es: "Problema", en: "Problem" },
        items: [
          {
            es: "Quien escribe sin tilde cree que la película falta en el catálogo.",
            en: "People who skip the accent think the film is missing from the catalogue.",
          },
        ],
      },
      {
        label: { es: "Criterios de aceptación", en: "Acceptance criteria" },
        items: [
          {
            es: "Amelie y Amélie devuelven los mismos resultados.",
            en: "Amelie and Amélie return the same results.",
          },
          {
            es: "Las mayúsculas dan igual.",
            en: "Upper and lower case make no difference.",
          },
          {
            es: "Si no hay resultados, la página lo dice.",
            en: "If there are no results, the page says so.",
          },
        ],
      },
      {
        label: { es: "Falta confirmar", en: "Still to confirm" },
        items: [
          {
            es: "Si aplica también a actores y directores.",
            en: "Whether it also applies to actors and directors.",
          },
        ],
      },
    ],
  },
  {
    id: "meeting",
    tab: { es: "Una reunión", en: "A meeting" },
    before: [
      { es: "Ana: entonces publicamos el jueves, ¿no?", en: "Ana: so we publish on Thursday, right?" },
      { es: "Luis: sí, si ya está el texto legal.", en: "Luis: yes, if the legal copy is ready." },
      { es: "Ana: todavía no. Lo pido yo mañana.", en: "Ana: not yet. I will ask for it tomorrow." },
    ],
    resultTitle: { es: "Publicación del jueves", en: "Thursday release" },
    result: [
      {
        label: { es: "Decisión", en: "Decision" },
        items: [{ es: "Se publica el jueves.", en: "It goes out on Thursday." }],
      },
      {
        label: { es: "Tarea", en: "Task" },
        items: [
          {
            es: "Pedir el texto legal. Responsable: Ana. Fecha: mañana.",
            en: "Ask for the legal copy. Owner: Ana. Due: tomorrow.",
          },
        ],
      },
      {
        label: { es: "Bloqueo", en: "Blocker" },
        items: [
          {
            es: "Sin texto legal, el jueves no se publica.",
            en: "Without the legal copy, nothing goes out on Thursday.",
          },
        ],
      },
    ],
  },
]);
