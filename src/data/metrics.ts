import { z } from "zod";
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
    id: "reach",
    value: 4,
    label: {
      es: "regiones y 3 países coordinados",
      en: "regions and 3 countries coordinated",
    },
  },
  {
    id: "certifications",
    value: 5,
    label: {
      es: "certificaciones en marcos de producto y agilidad",
      en: "certifications in product and agile frameworks",
    },
  },
]);
