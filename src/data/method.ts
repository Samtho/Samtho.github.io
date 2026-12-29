import { z } from "zod";
import { methodStepSchema, type MethodStep } from "./schema";

/** Como Sam aborda un problema de producto. Tres pasos, en orden. */
export const method: MethodStep[] = z.array(methodStepSchema).parse([
  {
    id: "cause",
    title: {
      es: "Buscar la causa.",
      en: "Look for the cause.",
    },
    description: {
      es: "Hablo con quien vive el problema y miro los datos hasta separar el síntoma de lo que lo provoca.",
      en: "I talk to the people living the problem and look at the data until I can tell the symptom from what is behind it.",
    },
  },
  {
    id: "clarity",
    title: { es: "Crear claridad.", en: "Create clarity." },
    description: {
      es: "Quién es dueño de qué, qué se prioriza, por qué se prioriza y cómo cada decisión llega a la persona correcta en el momento correcto.",
      en: "Who owns what, what gets prioritised and why, and how each decision reaches the right person at the right time.",
    },
  },
  {
    id: "action",
    title: {
      es: "Cerrar el hueco entre la reunión y la acción.",
      en: "Close the gap between the meeting and the action.",
    },
    description: {
      es: "Flujos reales de trabajo donde lo que se acuerda se convierte en algo que alguien puede ejecutar.",
      en: "Real working flows where what gets agreed turns into something someone can execute.",
    },
  },
]);
