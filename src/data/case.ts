import { caseSchema, type Case } from "./schema";

/**
 * Un caso de producto en el empleador actual. Solo cuenta lo que se puede ver
 * en internet y como decidio Sam: ni cifras, ni nombres, ni sistemas internos.
 */
export const productCase: Case = caseSchema.parse({
  title: {
    es: "Un caso: la nueva tienda de Giunti Psychometrics en Italia",
    en: "A case: the new Giunti Psychometrics store in Italy",
  },
  steps: [
    {
      id: "problem",
      title: { es: "El problema", en: "The problem" },
      description: {
        es: "Había que estrenar la tienda online con un diseño nuevo. En un proyecto así, cada revisión trae otra buena idea y la lista nunca se cierra.",
        en: "The online store had to open with a new design. In a project like this, every review brings another good idea and the list never closes.",
      },
    },
    {
      id: "decision",
      title: { es: "Mi decisión", en: "My decision" },
      description: {
        es: "Puse una regla: ante cada hallazgo, lo primero era saber si afectaba a la salida. Si no afectaba, quedaba por escrito para después, aunque fuera una buena mejora.",
        en: "I set a rule: for every finding, the first thing to know was whether it affected the launch. If it did not, it was written down for later, even when it was a good improvement.",
      },
    },
    {
      id: "test",
      title: { es: "La prueba", en: "The test" },
      description: {
        es: "Primero la usaron personas que no habían participado en el proyecto y después clientes reales. De ahí salieron cambios en el registro y en la compra.",
        en: "First it was used by people who had not taken part in the project, then by real customers. That led to changes in the sign-up and in the checkout.",
      },
    },
    {
      id: "result",
      title: { es: "El resultado", en: "The result" },
      description: {
        es: "La tienda abrió en octubre de 2026. Me quedó una lección: cuidar el alcance vale más que correr.",
        en: "The store opened in October 2026. I kept one lesson: looking after the scope is worth more than rushing.",
      },
    },
  ],
  link: {
    label: { es: "Ver la tienda", en: "See the store" },
    url: "https://www.giuntipsy.com/it-it/",
  },
});
