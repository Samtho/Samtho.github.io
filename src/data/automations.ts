import { z } from "zod";
import { automationSchema, type Automation } from "./schema";

/**
 * Tareas que Sam automatizo con IA en su trabajo actual. Misma regla que el
 * caso: ni cifras, ni nombres, ni sistemas internos. Cada una dice que hace la
 * IA, que hacen las reglas y que revisa una persona.
 */
export const automations: Automation[] = z.array(automationSchema).parse([
  {
    id: "catalogue",
    tab: { es: "El catálogo", en: "The catalogue" },
    title: {
      es: "De hojas sueltas a un catálogo listo para la tienda",
      en: "From loose sheets to a catalogue ready for the store",
    },
    steps: [
      {
        id: "problem",
        title: { es: "El problema", en: "The problem" },
        description: {
          es: "Cada producto vivía en sus propias hojas de Excel, pensadas para editar a mano. La tienda pedía tablas con una fila por producto. Pasarlo todo a mano era cuestión de meses.",
          en: "Each product lived in its own Excel sheets, made for editing by hand. The store needed tables with one row per product. Moving it all by hand would have taken months.",
        },
      },
      {
        id: "work",
        title: { es: "Qué hice", en: "What I did" },
        description: {
          es: "Con Claude construí una herramienta que reconoce el tipo de cada hoja, la convierte y la junta con las de su tipo. Para la carga final preparé los archivos directamente con IA.",
          en: "With Claude I built a tool that recognises the type of each sheet, converts it and groups it with others of its type. For the final load I prepared the files directly with AI.",
        },
      },
      {
        id: "change",
        title: { es: "Qué cambió", en: "What changed" },
        description: {
          es: "Menos trabajo manual y menos errores al preparar la carga. El método sirvió después en otro país.",
          en: "Less manual work and fewer mistakes when preparing the load. The method was later reused in another country.",
        },
      },
      {
        id: "lesson",
        title: { es: "Qué aprendí", en: "What I learned" },
        description: {
          es: "Una regla equivocada no da error, carga el dato que no es. Por eso hay que revisar una parte a mano.",
          en: "A wrong rule raises no error, it loads the wrong data. That is why part of it has to be checked by hand.",
        },
      },
    ],
    tools: ["claude", "excel", "javascript"],
  },
  {
    id: "report",
    tab: { es: "Los reportes", en: "The reports" },
    title: {
      es: "De archivos dispersos a un reporte que pido por chat",
      en: "From scattered files to a report I ask for by chat",
    },
    steps: [
      {
        id: "problem",
        title: { es: "El problema", en: "The problem" },
        description: {
          es: "Cada mes había que juntar las horas de varios equipos, en archivos y formatos distintos, para armar un solo reporte.",
          en: "Every month, hours from several teams had to be gathered, in different files and formats, to build a single report.",
        },
      },
      {
        id: "work",
        title: { es: "Qué hice", en: "What I did" },
        description: {
          es: "Repartí el trabajo: la IA reconoce y ordena los archivos y un programa con reglas hace las cuentas. Si falta algo o un dato no cuadra, me avisa.",
          en: "I split the work: AI recognises and sorts the files and a rule-based program does the maths. If something is missing or does not add up, it tells me.",
        },
      },
      {
        id: "change",
        title: { es: "Qué cambió", en: "What changed" },
        description: {
          es: "Pido el mes por chat y recibo el reporte listo para revisar y enviar.",
          en: "I ask for the month by chat and get the report ready to review and send.",
        },
      },
      {
        id: "lesson",
        title: { es: "Qué aprendí", en: "What I learned" },
        description: {
          es: "Las cuentas las hace el programa porque tienen que dar lo mismo todas las veces. La IA va donde hay que interpretar.",
          en: "The program does the maths because it has to give the same result every time. AI goes where something needs interpreting.",
        },
      },
    ],
    tools: ["claude", "python", "excel", "jira"],
  },
]);
