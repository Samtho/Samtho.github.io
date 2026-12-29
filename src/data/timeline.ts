import { z } from "zod";
import { timelineEntrySchema, type TimelineEntry } from "./schema";

/**
 * Trayectoria completa: trabajo, formacion y certificaciones.
 *
 * Los empleadores y los clientes aparecen aqui como contexto de un rol, que es
 * historial laboral publico. Lo que nunca entra es el detalle de sus proyectos,
 * sistemas o metricas: para eso esta la lista negra, que aplica a projects.
 *
 * El campo summary es opcional. Se rellena cuando aporta algo.
 */
export const timeline: TimelineEntry[] = z.array(timelineEntrySchema).parse([
  {
    id: "giunti-product-owner",
    kind: "work",
    org: "Giunti Psychometrics",
    start: "2026-02",
    end: null,
    role: { es: "Product Owner", en: "Product Owner" },
    summary: {
      es: "Llevo el producto del ecommerce global: 22 sitios en España, Italia, LATAM y Europa del Este, para psicología clínica, evaluación de RRHH y educación. El canal no tenía propiedad de producto previa. Definí quién decide qué, cómo se prioriza y cómo se valida lo que sale, y coordino los despliegues entre equipos de tres países.",
      en: "I own the product side of global ecommerce: 22 sites across Spain, Italy, LATAM and Eastern Europe, for clinical psychology, HR assessment and education. The channel had no prior product ownership. I defined who decides what, how work is prioritised and how releases are validated, and I coordinate deployments across teams in three countries.",
    },
    highlights: [],
    tags: ["delivery", "stakeholders", "strategy"],
  },
  {
    // Una sola entrada de organizacion: la progresion de Product Manager a
    // Agile Lead es parte de lo que cuenta la historia.
    id: "ntt-data",
    kind: "work",
    org: "NTT DATA",
    start: "2019-09",
    end: "2025-07",
    role: { es: "Agile Lead", en: "Agile Lead" },
    roles: [
      {
        role: { es: "Agile Lead", en: "Agile Lead" },
        start: "2022-07",
        end: "2025-07",
      },
      {
        role: { es: "Product Team Leader", en: "Product Team Leader" },
        start: "2020-12",
        end: "2022-06",
      },
      {
        role: {
          es: "Agile Project Management Officer",
          en: "Agile Project Management Officer",
        },
        start: "2020-07",
        end: "2020-12",
        context: {
          es: "Cliente: un banco chileno",
          en: "Client: a Chilean bank",
        },
      },
      {
        role: { es: "Product Manager", en: "Product Manager" },
        start: "2019-09",
        end: "2020-06",
        context: {
          es: "Cliente: una compañía de utilities",
          en: "Client: a utilities company",
        },
      },
    ],
    summary: {
      es: "Casi seis años y cuatro roles, de Product Manager a Agile Lead, con clientes de banca y utilities en Chile y LATAM. Trabajé lado a lado con product managers y product owners: los ayudé en su día a día y les enseñé qué hacer para mejorar el equipo y su productividad. También facilité más de cincuenta sesiones de planificación y retrospectiva.",
      en: "Almost six years and four roles, from Product Manager to Agile Lead, with banking and utilities clients in Chile and LATAM. I worked side by side with product managers and product owners: I helped them day to day and taught them what to do to improve the team and its productivity. I also facilitated more than fifty planning and retrospective sessions.",
    },
    highlights: [],
    tags: ["agile", "stakeholders", "delivery", "discovery"],
  },
  {
    id: "chattigo",
    kind: "work",
    org: "Chattigo",
    start: "2018-09",
    end: "2019-09",
    role: { es: "Product Owner", en: "Product Owner" },
    summary: {
      es: "Plataforma de chatbots. Implementación para un operador de telecomunicaciones en Perú y clientes en Chile y México.",
      en: "Chatbot platform. Rollout for a telecommunications operator in Peru and clients in Chile and Mexico.",
    },
    highlights: [],
    tags: ["delivery", "stakeholders"],
  },
  {
    id: "wultu",
    kind: "work",
    org: "Wultu Consultora ISAP",
    start: "2018-02",
    end: "2018-07",
    role: { es: "Product Owner", en: "Product Owner" },
    highlights: [],
    tags: ["delivery"],
  },
  {
    // Dos roles anidados: aqui empieza el giro de ingenieria hacia producto.
    id: "kupos",
    kind: "work",
    org: "Kupos.cl",
    start: "2016-02",
    end: "2018-01",
    role: {
      es: "Technical Product Owner",
      en: "Technical Product Owner",
    },
    roles: [
      {
        role: {
          es: "Technical Product Owner",
          en: "Technical Product Owner",
        },
        start: "2017-02",
        end: "2018-01",
      },
      {
        role: {
          es: "Ingeniero de Operaciones",
          en: "Operations Engineer",
        },
        start: "2016-02",
        end: "2017-01",
      },
    ],
    summary: {
      es: "Startup de transporte. Entré como ingeniero de operaciones y al año pasé a producto.",
      en: "Transport startup. I joined as an operations engineer and moved into product a year later.",
    },
    highlights: [],
    tags: ["delivery", "discovery"],
  },
  {
    id: "beconsult",
    kind: "work",
    org: "Beconsult",
    start: "2015-03",
    end: "2015-12",
    role: { es: "Programador", en: "Developer" },
    highlights: [],
    tags: [],
  },
  {
    id: "inelectra",
    kind: "work",
    org: "Inelectra",
    start: "2013-11",
    end: "2015-03",
    role: {
      es: "Ingeniero de Proyectos de Telecomunicaciones",
      en: "Telecommunications Project Engineer",
    },
    summary: {
      es: "Cables, protocolos, infraestructura: el tipo de trabajo donde si algo se rompe te enteras al instante.",
      en: "Cables, protocols, infrastructure: the kind of work where you find out the instant something breaks.",
    },
    highlights: [],
    tags: [],
  },
  {
    id: "banco-central-venezuela",
    kind: "work",
    org: "Banco Central de Venezuela",
    start: "2013-07",
    end: "2013-09",
    role: {
      es: "Pasante de Ingeniería de Telecomunicaciones",
      en: "Telecommunications Engineering Intern",
    },
    highlights: [],
    tags: [],
  },
  {
    id: "inesdi-master-business-analytics-ia",
    kind: "education",
    org: "INESDI Business Techschool · UNIE Universidad",
    start: "2025-10",
    // Fin del programa. El certificado se emitio el 3 de septiembre de 2026,
    // que es un hito distinto.
    end: "2026-07",
    role: {
      es: "Máster de Formación Permanente en Business Analytics e IA",
      en: "Postgraduate Master's in Business Analytics and AI",
    },
    summary: {
      es: "Edición Madrid 2510, curso 2025-2026. Diez módulos, 60 ECTS y trabajo de fin de máster. Programa apoyado en Python, SQL, Power BI, Tableau, Azure y GA4.",
      en: "Madrid 2510 cohort, 2025-2026. Ten modules, 60 ECTS and a final master's project. The programme runs on Python, SQL, Power BI, Tableau, Azure and GA4.",
    },
    highlights: [
      {
        es: "Trabajo de fin de máster: Panoplia, análisis del catálogo de una distribuidora de libros para una estrategia de exportación.",
        en: "Final master's project: Panoplia, a catalogue analysis for a book distributor, aimed at an export strategy.",
      },
    ],
    tags: ["data", "ai"],
  },
  {
    id: "kaplan-english",
    kind: "education",
    org: "Kaplan International College London",
    start: "2024-04",
    end: "2024-07",
    role: { es: "Programa de inglés", en: "English programme" },
    highlights: [],
    tags: [],
  },
  {
    id: "iebs-mba-transformacion-digital",
    kind: "education",
    org: "IEBS Business School",
    start: "2021-10",
    end: "2023-02",
    role: {
      es: "MBA en Transformación Digital",
      en: "MBA in Digital Transformation",
    },
    highlights: [],
    tags: ["strategy"],
  },
  {
    id: "ucab-ingenieria-telecomunicaciones",
    kind: "education",
    org: "Universidad Católica Andrés Bello",
    // Solo consta el anio, no el mes.
    start: "2007",
    end: "2013",
    role: {
      es: "Ingeniería de Telecomunicaciones",
      en: "Telecommunications Engineering",
    },
    highlights: [],
    tags: [],
  },
  {
    // Queda por verificar si Sam ademas tiene la certificacion SAFe RTE
    // (Release Train Engineer), que menciono en conversaciones anteriores.
    id: "safe-lean-portfolio-manager",
    kind: "certification",
    org: "Scaled Agile, Inc.",
    start: "2023",
    end: null,
    role: {
      es: "SAFe 6 Lean Portfolio Manager",
      en: "SAFe 6 Lean Portfolio Manager",
    },
    highlights: [],
    // Es de nivel portfolio, no de tren de entrega.
    tags: ["strategy", "agile"],
  },
  {
    id: "kanban-system-design",
    kind: "certification",
    org: "Kanban University",
    start: "2023",
    end: null,
    role: {
      es: "Kanban System Design (KSD)",
      en: "Kanban System Design (KSD)",
    },
    highlights: [],
    tags: ["agile", "delivery"],
  },
  {
    id: "okr-foundation",
    kind: "certification",
    // Sin emisor: Sam no lo ha verificado en su certificado.
    start: "2022",
    end: null,
    role: {
      es: "Certified OKR Foundation",
      en: "Certified OKR Foundation",
    },
    highlights: [],
    tags: ["strategy"],
  },
  {
    id: "certified-scrum-master",
    kind: "certification",
    org: "Scrum Alliance",
    start: "2020",
    end: null,
    role: {
      es: "Certified Scrum Master (CSM)",
      en: "Certified Scrum Master (CSM)",
    },
    highlights: [],
    tags: ["agile"],
  },
]);
