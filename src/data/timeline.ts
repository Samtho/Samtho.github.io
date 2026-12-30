import { z } from "zod";
import { timelineEntrySchema, type TimelineEntry } from "./schema";

/**
 * Trayectoria completa: trabajo, formacion y certificaciones.
 *
 * Fuentes: lo que cuenta Sam y su LinkedIn, tambien para los certificados.
 *
 * Los empleadores y los clientes aparecen aqui como contexto de un rol, que es
 * historial laboral publico. Lo que nunca entra es el detalle de sus proyectos,
 * sistemas o metricas: para eso esta la lista negra, que aplica a projects.
 *
 * El summary se lee en el dial: dos o tres frases, sobre lo que hizo o
 * aprendio. Los highlights solo salen al desplegar el puesto.
 */
export const timeline: TimelineEntry[] = z.array(timelineEntrySchema).parse([
  {
    id: "giunti-product-manager",
    kind: "work",
    org: "Giunti Psychometrics",
    orgLogo: { src: "/logos/giunti.webp", width: 244, height: 60 },
    start: "2026-02",
    end: null,
    role: { es: "Product Manager", en: "Product Manager" },
    summary: {
      es: "Llevo el producto del ecommerce global: 22 sitios en España, Italia, LATAM y Europa del Este, para psicología clínica, evaluación de RRHH y educación. El canal no tenía a nadie a cargo del producto. Definí quién decide qué, cómo se prioriza y cómo se valida lo que sale.",
      en: "I run the product side of global ecommerce: 22 sites across Spain, Italy, LATAM and Eastern Europe, for clinical psychology, HR assessment and education. Nobody owned the product before. I defined who decides what, how work is prioritised and how releases are validated.",
    },
    highlights: [
      {
        es: "Organicé el equipo y el trabajo por sprints: quién prioriza, quién valida y cuándo se publica.",
        en: "Set up the team and the sprint process: who prioritises, who validates and when things ship.",
      },
      {
        es: "Coordino las validaciones y los despliegues entre negocio y desarrollo, en tres países.",
        en: "I coordinate validation and deployments between business and engineering, across three countries.",
      },
      {
        es: "Automaticé con IA la preparación del catálogo y un reporte mensual.",
        en: "Automated the catalogue preparation and a monthly report with AI.",
      },
    ],
    tags: ["strategy", "stakeholders", "delivery", "ai"],
  },
  {
    id: "ntt-data-agile-lead",
    kind: "work",
    org: "NTT DATA",
    orgLogo: { src: "/logos/ntt-data.webp", width: 226, height: 46 },
    start: "2022-07",
    end: "2025-07",
    role: { es: "Agile Lead y Agile Coach", en: "Agile Lead and Agile Coach" },
    summary: {
      es: "Acompañé hasta cuatro equipos a la vez, cada uno con su Product Owner, su Scrum Master y sus desarrolladores. Les enseñé a decidir mejor qué construir, a planificar juntos y a mejorar lo que ya tenían, en Transbank, Banco de Chile, Entel y la propia NTT DATA.",
      en: "I worked with up to four teams at a time, each with its Product Owner, Scrum Master and developers. I taught them to make better calls on what to build, to plan together and to improve what they already had, at Transbank, Banco de Chile, Entel and NTT DATA itself.",
    },
    highlights: [
      {
        es: "Clientes: Transbank en 2022, Banco de Chile en 2023 y Entel, de telecomunicaciones, en 2025.",
        en: "Clients: Transbank in 2022, Banco de Chile in 2023 and Entel, in telecommunications, in 2025.",
      },
      {
        es: "En 2024 trabajé dentro de NTT DATA: ayudé a equipos internos, como recursos humanos y desarrollo, a organizarse mejor. También acompañé a los Scrum Masters que trabajaban con clientes.",
        en: "In 2024 I worked within NTT DATA: I helped internal teams, such as human resources and development, get better organised. I also supported the Scrum Masters working with clients.",
      },
      {
        es: "Trabajé con los Product Owners la visión, el roadmap y el backlog de sus productos.",
        en: "Worked with Product Owners on the vision, roadmap and backlog of their products.",
      },
      {
        es: "Facilité más de cincuenta sesiones de planificación y retrospectiva.",
        en: "Facilitated more than fifty planning and retrospective sessions.",
      },
      {
        es: "En una organización financiera, el índice de agilidad de los equipos pasó de 3,1 a 3,6 sobre 5.",
        en: "At a financial organisation, the teams' agility index went from 3.1 to 3.6 out of 5.",
      },
    ],
    tags: ["agile", "stakeholders", "strategy"],
  },
  {
    id: "ntt-data-scrum-master",
    kind: "work",
    org: "NTT DATA",
    orgLogo: { src: "/logos/ntt-data.webp", width: 226, height: 46 },
    start: "2020-07",
    end: "2022-06",
    role: { es: "Scrum Master", en: "Scrum Master" },
    summary: {
      es: "Empecé en la oficina ágil de proyectos de Banco de Chile y seguí como Scrum Master en Banco Santander y Telefónica. Ayudé a los Product Owners a definir el objetivo del producto y a ordenar el backlog. También ayudé a los equipos a entregar sin bloqueos.",
      en: "I started in the agile project office at Banco de Chile and went on as Scrum Master at Banco Santander and Telefónica. I helped Product Owners define the product goal and order the backlog, and helped teams deliver without blockers.",
    },
    highlights: [
      {
        es: "Ayudé a montar en remoto la PI Planning de siete equipos, junto con sus Product Owners y líderes técnicos.",
        en: "Helped set up a fully remote PI Planning for seven teams, with their Product Owners and tech leads.",
      },
      {
        es: "Aprendí cómo se decide producto en organizaciones muy grandes, con muchas áreas implicadas.",
        en: "Learned how product decisions get made in very large organisations, with many areas involved.",
      },
    ],
    tags: ["agile", "delivery"],
  },
  {
    id: "ntt-data-product-manager",
    kind: "work",
    org: "NTT DATA",
    orgLogo: { src: "/logos/ntt-data.webp", width: 226, height: 46 },
    start: "2019-09",
    end: "2020-06",
    role: { es: "Product Manager", en: "Product Manager" },
    summary: {
      es: "Trabajé para Enel, la compañía eléctrica, en la mejora de su sitio web. Llevaba los requisitos, los plazos y la solución de los problemas de la página con varios países de Latinoamérica y un equipo de desarrollo en España e Italia.",
      en: "I worked for Enel, the power company, on improving its website. I handled requirements, timelines and fixes with several Latin American countries and a development team in Spain and Italy.",
    },
    highlights: [
      {
        es: "Convertí lo que pedía el cliente en requisitos, pruebas y entregables.",
        en: "Turned what the client asked for into requirements, tests and deliverables.",
      },
      {
        es: "Dirigí las pruebas con usuarios y mantuve a todos los países al tanto de los plazos.",
        en: "Ran user testing and kept every country up to date on timelines.",
      },
    ],
    tags: ["delivery", "stakeholders", "discovery"],
  },
  {
    id: "chattigo",
    kind: "work",
    org: "Chattigo",
    orgLogo: { src: "/logos/chattigo.webp", width: 76, height: 76 },
    start: "2018-09",
    end: "2019-09",
    role: { es: "Product Owner", en: "Product Owner" },
    summary: {
      es: "Product Owner de una plataforma de chatbots para empresas de Chile, Perú y México. Levantaba los requisitos de cada cliente, escribía las historias de usuario, priorizaba el backlog y ayudaba a definir el roadmap.",
      en: "Product Owner of a chatbot platform for companies in Chile, Peru and Mexico. I gathered each client's requirements, wrote the user stories, prioritised the backlog and helped define the roadmap.",
    },
    highlights: [
      {
        es: "Implementación de la plataforma en Telefónica del Perú.",
        en: "Rollout of the platform at Telefónica del Perú.",
      },
      {
        es: "Chatbots para clientes de banca, retail, seguros y telecomunicaciones.",
        en: "Chatbots for clients in banking, retail, insurance and telecommunications.",
      },
      {
        es: "Definición de objetivos, resultados esperados e indicadores del producto.",
        en: "Definition of product goals, expected outcomes and indicators.",
      },
    ],
    tags: ["delivery", "stakeholders", "strategy"],
  },
  {
    id: "wultu",
    kind: "work",
    org: "Wultu Consultora ISAP",
    orgLogo: { src: "/logos/wultu.webp", width: 233, height: 50 },
    start: "2018-02",
    end: "2018-07",
    role: { es: "Product Owner", en: "Product Owner" },
    summary: {
      es: "Viajaba a Talca para entender cómo trabajaba el área de recursos humanos de una empresa frutícola. Con eso diseñé el paso de lo que usaban a un software propio que cubriera todo su proceso.",
      en: "I travelled to Talca to understand how the human resources team of a fruit company worked. With that I designed the move from what they were using to their own software, covering the whole process.",
    },
    highlights: [
      {
        es: "Diseñé los procesos, el modelo de datos y los casos de uso del módulo.",
        en: "Designed the processes, the data model and the use cases for the module.",
      },
      {
        es: "Tuve a cargo a tres personas de desarrollo.",
        en: "Led three developers.",
      },
    ],
    tags: ["delivery", "discovery"],
  },
  {
    // Dos roles anidados: aqui empieza el giro de ingenieria hacia producto.
    id: "kupos",
    kind: "work",
    org: "Kupos.cl",
    orgLogo: { src: "/logos/kupos.webp", width: 224, height: 52 },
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
      es: "El primer año, en operaciones, aprendí el negocio del transporte y conocí Chile. El segundo, ya en producto, aprendí la parte técnica: integramos por API a otras empresas de buses para vender también sus asientos en nuestra web.",
      en: "In my first year, in operations, I learned the transport business and got to know Chile. In the second, now in product, I learned the technical side: we integrated other bus companies through APIs so we could sell their seats on our site too.",
    },
    highlights: [
      {
        es: "Más de diez sistemas de operadores de buses integrados, junto con un equipo de programación en India.",
        en: "More than ten bus operator systems integrated, with a programming team in India.",
      },
      {
        es: "Operación y soporte de la aplicación que usaban más de veinte operadores.",
        en: "Operation and support of the application used by more than twenty operators.",
      },
      {
        es: "Tres personas a cargo, en soporte, operaciones e integraciones.",
        en: "Led three people across support, operations and integrations.",
      },
    ],
    tags: ["delivery", "discovery"],
  },
  {
    id: "beconsult",
    kind: "work",
    org: "Beconsult",
    orgLogo: { src: "/logos/beconsult.webp", width: 204, height: 42 },
    start: "2015-03",
    end: "2015-12",
    role: { es: "Analista Programador Java", en: "Java Programmer Analyst" },
    summary: {
      es: "Programaba en Java el ERP, el sistema de gestión que compartían las empresas de un holding, entre ellas Beco y EPA. Corregía errores y desarrollaba funcionalidades nuevas para cada una.",
      en: "I programmed in Java on the ERP, the management system shared by the companies of a holding, Beco and EPA among them. I fixed bugs and built new features for each one.",
    },
    highlights: [
      {
        es: "Aprendí cómo se construye el software por dentro: bases de datos, pruebas y depuración. Hoy me ayuda a hablar con desarrollo.",
        en: "I learned how software is built from the inside: databases, testing and debugging. Today it helps me talk to developers.",
      },
    ],
    tags: ["delivery"],
  },
  {
    id: "inelectra",
    kind: "work",
    org: "Inelectra",
    orgLogo: { src: "/logos/inelectra.webp", width: 68, height: 68 },
    start: "2013-11",
    end: "2015-03",
    role: {
      es: "Ingeniero de Proyectos de Telecomunicaciones",
      en: "Telecommunications Project Engineer",
    },
    summary: {
      es: "Llevaba la parte de telecomunicaciones y cableado estructurado dentro de un proyecto grande de infraestructura. Aquí aprendí cómo se lleva un proyecto: alcance, materiales, avance y problemas que resolver a tiempo.",
      en: "I handled telecommunications and structured cabling within a large infrastructure project. This is where I learned how a project is run: scope, materials, progress and problems to solve in time.",
    },
    highlights: [
      {
        es: "Analizaba los planos y definía las especificaciones de los materiales de la obra.",
        en: "Analysed the drawings and set the specifications for the materials on site.",
      },
      {
        es: "Revisaba el avance con el líder del proyecto y preparaba los informes periódicos.",
        en: "Reviewed progress with the project lead and prepared the regular reports.",
      },
    ],
    tags: [],
  },
  {
    id: "banco-central-venezuela",
    kind: "work",
    org: "Banco Central de Venezuela",
    orgLogo: { src: "/logos/banco-central-venezuela.webp", width: 84, height: 84 },
    start: "2013-07",
    end: "2013-09",
    role: {
      es: "Becario de Ingeniería de Telecomunicaciones",
      en: "Telecommunications Engineering Intern",
    },
    summary: {
      es: "Mi primer trabajo: ayudé a mejorar la plataforma de videoconferencia del banco.",
      en: "My first job: I helped improve the bank's video conferencing platform.",
    },
    highlights: [
      {
        es: "Cableado estructurado, instalación de equipos de red y pruebas de audio y video.",
        en: "Structured cabling, network equipment installation and audio and video testing.",
      },
    ],
    tags: [],
  },
  {
    id: "inesdi-master-business-analytics-ia",
    kind: "education",
    org: "INESDI Business Techschool · UNIE Universidad",
    orgLogo: { src: "/logos/inesdi.webp", width: 212, height: 34 },
    start: "2025-10",
    // Fin del programa. El certificado se emitio el 3 de septiembre de 2026,
    // que es un hito distinto.
    end: "2026-07",
    role: {
      es: "Máster en Business Analytics e IA",
      en: "Master's in Business Analytics and AI",
    },
    summary: {
      es: "Diez módulos, 60 ECTS y trabajo de fin de máster, en Madrid. Programa apoyado en Python, SQL, Power BI, Tableau, Azure y GA4.",
      en: "Ten modules, 60 ECTS and a final master's project, in Madrid. The programme runs on Python, SQL, Power BI, Tableau, Azure and GA4.",
    },
    highlights: [
      {
        es: "Trabajo de fin de máster: Panoplia, análisis del catálogo de una distribuidora de libros para una estrategia de exportación.",
        en: "Final master's project: Panoplia, a catalogue analysis for a book distributor, aimed at an export strategy.",
      },
    ],
    certificate: { src: "/certs/master-inesdi.webp", width: 1000, height: 707 },
    tags: ["data", "ai"],
  },
  {
    id: "kaplan-english",
    kind: "education",
    org: "Kaplan International College London",
    orgLogo: { src: "/logos/kaplan.webp", width: 224, height: 41 },
    start: "2024-04",
    end: "2024-07",
    role: { es: "Programa de inglés, nivel C1", en: "English programme, C1 level" },
    summary: {
      es: "Tres meses en Londres, en el nivel C1. Clases de inglés para hablar, escuchar, leer y escribir con soltura en contextos académicos y profesionales, con compañeros de muchos países.",
      en: "Three months in London, at C1 level. English classes to speak, listen, read and write fluently in academic and professional settings, with classmates from many countries.",
    },
    highlights: [],
    tags: [],
  },
  {
    id: "iebs-mba-transformacion-digital",
    kind: "education",
    org: "IEBS Business School",
    orgLogo: { src: "/logos/iebs.webp", width: 224, height: 33 },
    start: "2021-10",
    end: "2023-02",
    role: {
      es: "MBA en Transformación Digital",
      en: "MBA in Digital Transformation",
    },
    summary: {
      es: "MBA in Digital Business, 1.125 horas, mientras trabajaba en NTT DATA. Estrategia digital, Lean Startup, desarrollo ágil de producto, encaje entre producto y mercado, experiencia de cliente, captación y finanzas, con un proyecto final.",
      en: "MBA in Digital Business, 1,125 hours, while working at NTT DATA. Digital strategy, Lean Startup, agile product development, product market fit, customer experience, growth and finance, with a final project.",
    },
    highlights: [],
    certificate: { src: "/certs/mba-iebs.webp", width: 800, height: 547 },
    tags: ["strategy"],
  },
  {
    id: "ucab-ingenieria-telecomunicaciones",
    kind: "education",
    org: "Universidad Católica Andrés Bello",
    orgLogo: { src: "/logos/ucab.webp", width: 224, height: 37 },
    // Solo consta el anio, no el mes.
    start: "2007",
    end: "2013",
    role: {
      es: "Ingeniería de Telecomunicaciones",
      en: "Telecommunications Engineering",
    },
    summary: {
      es: "Diseño y prueba de redes, circuitos y sistemas de comunicación, en Caracas: redes de datos, antenas, radiocomunicaciones, señales y fibra óptica. De aquí viene mi forma de ver un producto como un sistema con piezas que dependen unas de otras.",
      en: "Design and testing of networks, circuits and communication systems, in Caracas: data networks, antennas, radio communications, signals and optical fibre. It is where I learned to see a product as a system whose parts depend on each other.",
    },
    highlights: [],
    tags: [],
  },
  {
    id: "ai-product-management",
    kind: "certification",
    org: "Pendo",
    orgLogo: { src: "/logos/pendo.webp", width: 224, height: 52 },
    start: "2025",
    end: null,
    role: {
      es: "AI for Product Management",
      en: "AI for Product Management",
    },
    highlights: [],
    certificate: { src: "/certs/ai-product-management.webp", width: 640, height: 640 },
    tags: ["ai", "strategy"],
  },
  {
    // Las dos de SAFe se renuevan cada anio. Credly las marca caducadas, asi
    // que se publica el periodo en que estuvieron vigentes.
    id: "safe-release-train-engineer",
    kind: "certification",
    org: "Scaled Agile, Inc.",
    orgLogo: { src: "/logos/scaled.webp", width: 211, height: 60 },
    start: "2025",
    end: "2026",
    role: {
      es: "SAFe 6 Release Train Engineer",
      en: "SAFe 6 Release Train Engineer",
    },
    highlights: [],
    certificate: { src: "/certs/safe-rte.webp", width: 800, height: 630 },
    tags: ["agile", "delivery"],
  },
  {
    id: "speakercoach-executive",
    kind: "certification",
    org: "SpeakerCoach",
    orgLogo: { src: "/logos/speakercoach.webp", width: 68, height: 68 },
    start: "2025",
    end: null,
    role: {
      es: "Comunicación y Liderazgo, programa Executive",
      en: "Communication and Leadership, Executive programme",
    },
    highlights: [],
    certificate: { src: "/certs/speakercoach.webp", width: 480, height: 362 },
    tags: ["stakeholders"],
  },
  {
    id: "safe-lean-portfolio-manager",
    kind: "certification",
    org: "Scaled Agile, Inc.",
    orgLogo: { src: "/logos/scaled.webp", width: 211, height: 60 },
    start: "2023",
    end: "2025",
    role: {
      es: "SAFe 6 Lean Portfolio Manager",
      en: "SAFe 6 Lean Portfolio Manager",
    },
    highlights: [],
    certificate: { src: "/certs/safe-lpm.webp", width: 800, height: 639 },
    // Es de nivel portfolio, no de tren de entrega.
    tags: ["strategy", "agile"],
  },
  {
    id: "unfix-foundation",
    kind: "certification",
    org: "unFIX",
    orgLogo: { src: "/logos/unfix.webp", width: 198, height: 60 },
    start: "2023",
    end: null,
    // El documento acredita asistencia, por eso se presenta como taller.
    role: {
      es: "Taller unFIX Foundation",
      en: "unFIX Foundation Workshop",
    },
    highlights: [],
    certificate: { src: "/certs/unfix-foundation.webp", width: 1092, height: 765 },
    tags: ["agile"],
  },
  {
    id: "kanban-system-design",
    kind: "certification",
    org: "Kanban University",
    orgLogo: { src: "/logos/kanban-university.webp", width: 199, height: 60 },
    start: "2023",
    end: null,
    role: {
      es: "Kanban System Design (KSD)",
      en: "Kanban System Design (KSD)",
    },
    highlights: [],
    certificate: { src: "/certs/kanban-system-design.webp", width: 900, height: 1273 },
    tags: ["agile", "delivery"],
  },
  {
    id: "okr-foundation",
    kind: "certification",
    org: "OKR Institute",
    orgLogo: { src: "/logos/okr-institute.webp", width: 161, height: 20 },
    start: "2022",
    end: null,
    role: {
      es: "Certified OKR Foundation",
      en: "Certified OKR Foundation",
    },
    highlights: [],
    certificate: { src: "/certs/okr-foundation.webp", width: 800, height: 568 },
    tags: ["strategy"],
  },
  {
    id: "professional-scrum-master",
    kind: "certification",
    org: "Scrum.org",
    orgLogo: { src: "/logos/scrum-org.webp", width: 224, height: 57 },
    start: "2020",
    end: null,
    role: {
      es: "Professional Scrum Master I",
      en: "Professional Scrum Master I",
    },
    highlights: [],
    certificate: { src: "/certs/psm-i.webp", width: 800, height: 617 },
    tags: ["agile"],
  },
  {
    id: "software-product-management",
    kind: "certification",
    org: "University of Alberta, Coursera",
    orgLogo: { src: "/logos/alberta.webp", width: 220, height: 60 },
    start: "2018",
    end: null,
    role: {
      es: "Introduction to Software Product Management",
      en: "Introduction to Software Product Management",
    },
    highlights: [],
    certificate: {
      src: "/certs/software-product-management.webp",
      width: 800,
      height: 615,
    },
    tags: ["strategy", "discovery"],
  },
]);
