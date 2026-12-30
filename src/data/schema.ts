import { z } from "zod";

/**
 * Esquemas de todo el contenido del sitio.
 *
 * Cada archivo de src/data/ valida contra su esquema en el momento de exportar,
 * de forma que un dato mal formado rompe el build y no la pagina en produccion.
 */

/** Marcador literal para los datos que Sam todavia no ha dado. */
export const TODO = "TODO: Sam debe rellenar";

/**
 * Marcador visible. A diferencia de TODO, este se renderiza en la pagina:
 * Sam ve el hueco en su sitio y lo corrige mirandolo. Un test comprueba que
 * no queden antes de publicar la URL en el CV.
 */
export const PENDING = "[por definir]";

/**
 * Envuelve un esquema restrictivo (fecha, URL, email) para que tambien acepte
 * cualquiera de los dos marcadores de pendiente. Los campos de texto libre no
 * lo necesitan: ambos marcadores son cadenas no vacias y pasan su validacion.
 */
const pending = <T extends z.ZodType>(schema: T) =>
  z.union([schema, z.literal(TODO), z.literal(PENDING)]);

/** Todo texto visible existe en los dos idiomas. Sin excepciones. */
export const bilingualSchema = z.object({
  es: z.string().min(1),
  en: z.string().min(1),
});
export type Bilingual = z.infer<typeof bilingualSchema>;

/**
 * Enum cerrado de competencias. Lo comparten timeline y projects, de modo que
 * los filtros de la timeline y las etiquetas de los proyectos hablan el mismo
 * idioma. Son competencias, no sectores ni tecnologias: un dominio como
 * ecommerce o un stack como React no entran aqui.
 *
 * Las etiquetas visibles de cada tag viven en los diccionarios de i18n, porque
 * son chrome de interfaz y no contenido.
 */
export const COMPETENCY_TAGS = [
  "discovery",
  "strategy",
  "delivery",
  "data",
  "ai",
  "agile",
  "stakeholders",
] as const;

export const competencyTagSchema = z.enum(COMPETENCY_TAGS);
export type CompetencyTag = z.infer<typeof competencyTagSchema>;

/**
 * Fechas de trayectoria. Admite YYYY-MM y tambien YYYY a secas, porque de la
 * formacion mas antigua solo consta el anio. El orden lexicografico sigue
 * siendo correcto: "2007" < "2007-01" < "2008".
 */
export const dateSchema = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "usa el formato YYYY-MM o YYYY");

export const yearSchema = z
  .string()
  .regex(/^\d{4}$/, "usa el formato YYYY");

export const profileSchema = z.object({
  name: z.string().min(1),
  headline: bilingualSchema,
  bio: bilingualSchema,
  location: bilingualSchema,
  email: pending(z.email()),
  linkedin: pending(z.url()),
  github: z.url(),
  /** Foto del hero. Sin ella la seccion funciona igual. */
  photo: z.string().startsWith("/"),
  cvPath: z.string().startsWith("/"),
  /** Clave de Web3Forms. Es publica por diseno: solo permite escribirle a Sam. */
  formKey: z.uuid().optional(),
});
export type Profile = z.infer<typeof profileSchema>;

/** El carnet de "Sobre mi". El numero y la experiencia salen de la trayectoria. */
export const badgeSchema = z.object({
  photo: z.string().startsWith("/"),
  initials: z.string().min(1),
  role: z.string().min(1),
  area: bilingualSchema,
  /** El reverso: quien es, en pocas lineas. */
  facts: z.array(bilingualSchema).min(3).max(6),
});
export type Badge = z.infer<typeof badgeSchema>;

/** Un rol dentro de una misma organizacion, para mostrar la progresion. */
export const timelineRoleSchema = z.object({
  role: bilingualSchema,
  start: pending(dateSchema),
  end: pending(dateSchema).nullable(),
  /** Contexto corto del encargo, por ejemplo el cliente. */
  context: bilingualSchema.optional(),
});
export type TimelineRole = z.infer<typeof timelineRoleSchema>;

const timelineEntryBaseSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["work", "education", "certification"]),
  /**
   * Empleador, centro o entidad emisora. Opcional solo para certificaciones:
   * el nombre de la certificacion ya identifica lo que importa, y publicar un
   * emisor sin verificar es peor que no publicarlo.
   */
  org: z.string().min(1).optional(),
  /** Logo para el dial, en public/logos. Las medidas son las de pantalla. */
  orgLogo: z
    .object({
      src: z.string().startsWith("/logos/"),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
  start: pending(dateSchema),
  /** null significa "en curso". El marcador TODO significa "no lo se todavia". */
  end: pending(dateSchema).nullable(),
  /** Rol de cabecera. En una organizacion con varios roles, el ultimo. */
  role: bilingualSchema,
  /**
   * Progresion dentro de la misma organizacion, de mas reciente a mas antiguo.
   * Se omite cuando solo hubo un rol.
   */
  roles: z.array(timelineRoleSchema).optional(),
  /**
   * Opcional a proposito. Una certificacion o un rol de hace diez anios se
   * explican con su titulo; forzar un resumen solo produce relleno.
   */
  summary: bilingualSchema.optional(),
  highlights: z.array(bilingualSchema),
  /** Imagen del certificado o diploma, en public/certs. */
  certificate: z
    .object({
      src: z.string().startsWith("/certs/"),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
  tags: z.array(competencyTagSchema),
});

export const timelineEntrySchema = timelineEntryBaseSchema.superRefine(
  (entry, ctx) => {
    if (entry.kind !== "certification" && !entry.org) {
      ctx.addIssue({
        code: "custom",
        path: ["org"],
        message: "Un trabajo o una formacion siempre tienen organizacion.",
      });
    }
  },
);
export type TimelineEntry = z.infer<typeof timelineEntrySchema>;

/**
 * Lista negra de confidencialidad.
 *
 * Aplica solo a projects, nunca a timeline: Giunti y NTT DATA son historial
 * laboral publico y deben poder aparecer como empleadores. Lo que no puede
 * aparecer es un proyecto, sistema o cliente de un empleador.
 *
 * Sam: anade aqui los nombres de sistemas internos, productos y clientes que
 * nunca deben salir publicados. La comparacion no distingue mayusculas.
 */
export const CONFIDENTIAL_TERMS = [
  // Empleadores
  "giunti",
  "psychometrics",
  "ntt data",
  // Sistemas de empleadores
  "galileo",
  "magento",
  // Clientes de empleadores anteriores
  "enel",
  "banco de chile",
  "telefonica",
  "movistar",
  "transbank",
  "metlife",
  "wom",
  "afp habitat",
  "evo payments",
  "intercam",
  "kupos",
  "pasajebus",
  "ticketsimply",
  "inelectra",
  "beconsult",
  "chattigo",
  "wultu",
] as const;

/** Minusculas y sin tildes, para que "Telefonica" y "Telefónica" sean lo mismo. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Devuelve los terminos prohibidos que aparecen en un texto.
 *
 * Compara por palabra completa y no por subcadena: terminos cortos como "wom"
 * dispararian falsos positivos dentro de palabras como "women".
 */
export function findConfidentialTerms(text: string): string[] {
  const haystack = normalize(text);
  return CONFIDENTIAL_TERMS.filter((term) => {
    const escaped = normalize(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`).test(haystack);
  });
}

/**
 * Una familia dentro de un sistema. Solo la usa el panel de las skills: es
 * lo que convierte "una docena de skills" en algo que se puede leer de un
 * vistazo sin enumerarlas una a una.
 */
export const systemFamilySchema = z.object({
  label: bilingualSchema,
  description: bilingualSchema,
});
export type SystemFamily = z.infer<typeof systemFamilySchema>;

/** Un embed dentro de un panel. Panoplia tiene dos, en pestanas internas. */
export const embedSchema = z.object({
  label: bilingualSchema,
  url: z.url(),
});
export type Embed = z.infer<typeof embedSchema>;

export const projectSchema = z
  .object({
    id: z.string().min(1),
    /** Seccion en la que aparece: apps o sistema de IA. */
    group: z.enum(["apps", "ai"]),
    name: z.string().min(1),
    /**
     * Titular del panel, cuando no basta con el nombre. El nombre sigue
     * mandando en la lista de apps y en las tarjetas, que son
     * sitios donde una frase larga no cabe.
     */
    headline: bilingualSchema.optional(),
    /** Subtitulo de la ficha: una frase de que hace. */
    tagline: bilingualSchema,
    description: bilingualSchema.optional(),
    year: pending(yearSchema),
    // Los cuatro bloques de la ficha, en su orden de lectura.
    problem: bilingualSchema,
    role: bilingualSchema,
    decision: bilingualSchema,
    stack: z.array(z.string().min(1)),
    tags: z.array(competencyTagSchema),
    liveUrl: pending(z.url()).optional(),
    repoUrl: pending(z.url()).optional(),
    embeds: z.array(embedSchema).default([]),
    /**
     * Que captura encabeza la tarjeta del catalogo, cuando no es la que
     * lleva el id del proyecto. Solo Panoplia la necesita: tiene dos apps
     * publicadas y la tarjeta la encabeza la defensa.
     */
    thumb: z.string().optional(),
    /** Familias del sistema, para los paneles que agrupan muchas piezas. */
    families: z.array(systemFamilySchema).default([]),
    /** id de otro panel con el que este se lee mejor. */
    related: z.string().optional(),
    /** Obligatorio y sin valor por defecto: obliga a decidir en cada proyecto. */
    confidential: z.boolean(),
    source: z.enum(["personal", "academic", "employer"]),
  })
  // Las dos reglas de confidencialidad se validan al parsear, no solo en los
  // tests, para que el build falle antes de publicar nada.
  .superRefine((project, ctx) => {
    if (project.source === "employer" && !project.confidential) {
      ctx.addIssue({
        code: "custom",
        path: ["confidential"],
        message:
          "Un proyecto de un empleador siempre es confidential: true. Es trabajo que no te pertenece.",
      });
    }

    if (project.confidential) return;

    const publicText: Array<[string, string]> = [
      ["name", project.name],
      ["tagline.es", project.tagline.es],
      ["tagline.en", project.tagline.en],
      ["problem.es", project.problem.es],
      ["problem.en", project.problem.en],
      ["decision.es", project.decision.es],
      ["decision.en", project.decision.en],
      ...(project.headline
        ? ([
            ["headline.es", project.headline.es],
            ["headline.en", project.headline.en],
          ] as Array<[string, string]>)
        : []),
      ...project.families.flatMap((family, index): Array<[string, string]> => [
        [`families[${index}].label.es`, family.label.es],
        [`families[${index}].label.en`, family.label.en],
        [`families[${index}].description.es`, family.description.es],
        [`families[${index}].description.en`, family.description.en],
      ]),
      ...(project.description
        ? ([
            ["description.es", project.description.es],
            ["description.en", project.description.en],
          ] as Array<[string, string]>)
        : []),
    ];

    for (const [field, text] of publicText) {
      const found = findConfidentialTerms(text);
      if (found.length > 0) {
        ctx.addIssue({
          code: "custom",
          path: field.split("."),
          message: `Termino confidencial en un proyecto publico: ${found.join(", ")}`,
        });
      }
    }
  });
export type Project = z.infer<typeof projectSchema>;

export const capabilitySchema = z.object({
  id: z.string().min(1),
  /** Ata cada competencia destacada al mismo enum que filtra la timeline. */
  tag: competencyTagSchema,
  title: bilingualSchema,
  description: bilingualSchema,
});
export type Capability = z.infer<typeof capabilitySchema>;

export const metricSchema = z.object({
  id: z.string().min(1),
  /** Valor numerico para el contador animado. */
  value: pending(z.number().nonnegative()),
  /** Punto de partida, para las metricas de tipo "de X a Y". */
  baseline: z.number().nonnegative().optional(),
  /** Se pinta pegado al numero: "+", "%", "/5". */
  suffix: z.string().optional(),
  label: bilingualSchema,
  /** De donde sale el numero, cuando hace falta explicarlo. */
  source: bilingualSchema.optional(),
});
export type Metric = z.infer<typeof metricSchema>;

export const toolWorkSchema = z.enum([
  "jano",
  "map-posters",
  "panoplia",
  "the-movies-database",
  "aura-closet",
  "pi-planning-lite",
  "master",
  "site",
]);
export type ToolWork = z.infer<typeof toolWorkSchema>;

export const toolGroupSchema = z.object({
  id: z.string().min(1),
  label: bilingualSchema,
  tools: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        /** Para que la usa, en una linea. */
        use: bilingualSchema,
        works: z.array(toolWorkSchema),
      }),
    )
    .min(1),
});
export type ToolGroup = z.infer<typeof toolGroupSchema>;

/** `orgs` usa los mismos nombres que timeline.ts: hay test. */
export const countrySchema = z.object({
  id: z.enum(["ve", "cl", "in", "pe", "mx", "ar", "br", "co", "es", "it"]),
  name: bilingualSchema,
  orgs: z.array(z.string().min(1)).min(1),
});
export type Country = z.infer<typeof countrySchema>;

/** Un logro: `title` dice que consiguio, `figure` lo mide y `how` cuenta que hizo. */
export const achievementSchema = z.object({
  id: z.string().min(1),
  icon: z.enum(["board", "bus", "target", "rise", "talk", "teach"]),
  figure: bilingualSchema,
  /** Va mas pequenia, pegada a la cifra: "%" o "/5". */
  unit: z.string().optional(),
  title: bilingualSchema,
  place: bilingualSchema,
  how: bilingualSchema,
  /** Donde se puede comprobar, si es publico. */
  proof: z.object({ label: bilingualSchema, url: z.url() }).optional(),
});
export type Achievement = z.infer<typeof achievementSchema>;

export const faqItemSchema = z.object({
  id: z.string().min(1),
  question: bilingualSchema,
  answer: bilingualSchema,
});
export type FaqItem = z.infer<typeof faqItemSchema>;

export const methodStepSchema = z.object({
  id: z.string().min(1),
  title: bilingualSchema,
  description: bilingualSchema,
});
export type MethodStep = z.infer<typeof methodStepSchema>;

/** Un caso contado en pasos, con un enlace a lo que se puede ver. */
export const caseSchema = z.object({
  title: bilingualSchema,
  steps: z.array(methodStepSchema).length(4),
  link: z.object({ label: bilingualSchema, url: z.url() }),
});
export type Case = z.infer<typeof caseSchema>;

/** Una tarea automatizada con IA en el trabajo. `tools` son ids de tools.ts. */
export const automationSchema = z.object({
  id: z.enum(["catalogue", "report"]),
  tab: bilingualSchema,
  title: bilingualSchema,
  steps: z.array(methodStepSchema).length(4),
  tools: z.array(z.string().min(1)).min(1),
});
export type Automation = z.infer<typeof automationSchema>;

/** Una parte del mapa de un Product Manager. */
export const mapNodeSchema = z.object({
  id: z.string().min(1),
  name: bilingualSchema,
  /** Posicion en el plano, en porcentaje. */
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  /** "cycle" va en el recorrido; "core" va dentro y sostiene a las demas. */
  ring: z.enum(["cycle", "core"]),
  question: bilingualSchema,
  topics: z.array(bilingualSchema).min(3),
  ai: bilingualSchema,
});
export type MapNode = z.infer<typeof mapNodeSchema>;

/** Un antes y despues de una skill, con material inventado para la pagina. */
export const demoSchema = z.object({
  id: z.enum(["ticket", "meeting"]),
  tab: bilingualSchema,
  before: z.array(bilingualSchema).min(1),
  resultTitle: bilingualSchema,
  result: z
    .array(z.object({ label: bilingualSchema, items: z.array(bilingualSchema) }))
    .min(1),
});
export type Demo = z.infer<typeof demoSchema>;

/** Un tic de escritura y como se reconoce en cada idioma. */
export const ticSchema = z.object({
  id: z.string().min(1),
  label: bilingualSchema,
  tip: bilingualSchema,
  patterns: z.object({
    spanish: z.array(z.string().min(1)),
    english: z.array(z.string().min(1)),
  }),
  /** Pares de busqueda y reemplazo, en orden. */
  fixes: z.object({
    spanish: z.array(z.tuple([z.string().min(1), z.string()])),
    english: z.array(z.tuple([z.string().min(1), z.string()])),
  }),
});
export type Tic = z.infer<typeof ticSchema>;

const weight = z.number().int().min(1).max(8);

/** Una peticion del juego de priorizar. */
export const requestSchema = z.object({
  id: z.string().min(1),
  name: bilingualSchema,
  /** Quien la pide y con que argumento. */
  voice: bilingualSchema,
  why: bilingualSchema,
  days: z.number().int().positive(),
  value: weight,
  urgency: weight,
  risk: weight,
});
export type Request = z.infer<typeof requestSchema>;
