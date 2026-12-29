import { z } from "zod";
import { capabilitySchema, type Capability } from "./schema";

/**
 * Competencias destacadas, la seccion de "features" de la pagina.
 *
 * Son exactamente las siete del enum: una competencia por tag, sin huecos.
 * Un test lo comprueba, para que anadir un tag obligue a describirlo.
 *
 * El ingles es traduccion pendiente de la revision de Sam.
 */
export const capabilities: Capability[] = z.array(capabilitySchema).parse([
  {
    id: "discovery",
    tag: "discovery",
    title: { es: "Discovery", en: "Discovery" },
    description: {
      es: "Entender el problema antes de construir. Hablar con quien lo sufre y separar el síntoma de la causa.",
      en: "Understand the problem before building. Talk to the people living it and separate the symptom from the cause.",
    },
  },
  {
    id: "strategy",
    tag: "strategy",
    title: { es: "Estrategia", en: "Strategy" },
    description: {
      es: "Decidir qué entra y qué espera, con un porqué que resiste la pregunta de cualquiera.",
      en: "Decide what ships and what waits, with a rationale that holds up to anyone's question.",
    },
  },
  {
    id: "delivery",
    tag: "delivery",
    title: { es: "Delivery", en: "Delivery" },
    description: {
      es: "Llevar producto a producción en entornos con varios países, varios equipos y ninguna estructura previa.",
      en: "Ship product in settings with several countries, several teams and no structure in place.",
    },
  },
  {
    id: "data",
    tag: "data",
    title: { es: "Datos", en: "Data" },
    description: {
      es: "Convertir datos en decisiones con Python, SQL y Power BI. Saber reconocer cuándo los datos todavía no alcanzan.",
      en: "Turn data into decisions with Python, SQL and Power BI, and recognise when the data is not enough yet.",
    },
  },
  {
    id: "ai",
    tag: "ai",
    title: { es: "IA aplicada", en: "Applied AI" },
    description: {
      es: "Usar IA dentro del sistema de trabajo diario, en flujos que cierran el hueco entre una reunión y una acción, con integraciones MCP en Power BI y Miro.",
      en: "Use AI inside the daily working system, in flows that close the gap between a meeting and an action, with MCP integrations in Power BI and Miro.",
    },
  },
  {
    id: "agile",
    tag: "agile",
    title: { es: "Agilidad", en: "Agile" },
    description: {
      es: "Trabajar lado a lado con product managers y product owners para que el equipo funcione mejor y entregue más.",
      en: "Work side by side with product managers and product owners so the team works better and delivers more.",
    },
  },
  {
    id: "stakeholders",
    tag: "stakeholders",
    title: { es: "Stakeholders", en: "Stakeholders" },
    description: {
      es: "Coordinar áreas, equipos y países que no comparten prioridades ni huso horario.",
      en: "Coordinate areas, teams and countries that share neither priorities nor time zone.",
    },
  },
]);
