import { z } from "zod";
import { countries } from "./countries";
import { metricSchema, type Metric } from "./schema";

/**
 * Numeros de la trayectoria que Sam decidio publicar. El indice de agilidad
 * vive en achievements.ts, con lo que hizo para moverlo.
 * Todas tienen que poder defenderse en una entrevista.
 */
export const metrics: Metric[] = z.array(metricSchema).parse([
  {
    id: "experience",
    value: 10,
    suffix: "+",
    label: {
      es: "años en producto y agilidad",
      en: "years in product and agile",
    },
  },
  {
    id: "masters",
    value: 2,
    label: {
      es: "másteres: uno en Business Analytics e IA y un MBA en Transformación Digital",
      en: "master's degrees: one in Business Analytics and AI and an MBA in Digital Transformation",
    },
  },
  {
    id: "countries",
    value: countries.length,
    label: {
      es: "países con cuya gente he trabajado",
      en: "countries whose people I have worked with",
    },
  },
]);
