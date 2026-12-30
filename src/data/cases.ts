import { z } from "zod";
import { caseSchema, type Case } from "./schema";

/**
 * Casos del trabajo actual de Sam. Se abren de uno en uno, asi que se pueden
 * sumar mas sin alargar la pagina. Textos cortos a proposito.
 *
 * Ni nombres, ni sistemas internos, ni cifras de negocio. Las unicas cifras son
 * las que Sam reviso y dio por publicables (30 de diciembre de 2026).
 */
export const cases: Case[] = z.array(caseSchema).parse([
  {
    id: "store",
    name: { es: "La tienda de Italia", en: "The store in Italy" },
    problem: {
      es: "Había que estrenar la tienda con un diseño nuevo y cada revisión traía otra buena idea.",
      en: "The store had to open with a new design and every review brought another good idea.",
    },
    work: {
      es: "Puse una regla: lo que no afectaba a la salida quedaba por escrito para después. Primero la probaron personas ajenas al proyecto y luego clientes reales.",
      en: "I set a rule: whatever did not affect the launch was written down for later. People outside the project tested it first, then real customers.",
    },
    result: {
      value: { es: "Octubre de 2026", en: "October 2026" },
      label: { es: "La tienda abrió con cambios en el registro y en la compra que salieron de esas pruebas.", en: "The store opened with changes to sign-up and checkout that came from those tests." },
    },
    tools: [],
    link: { label: { es: "Ver la tienda", en: "See the store" }, url: "https://www.giuntipsy.com/it-it/" },
  },
  {
    id: "catalogue",
    name: { es: "El catálogo", en: "The catalogue" },
    problem: {
      es: "Cada producto vivía en hojas de Excel hechas para editar a mano. Pasarlas una a una a la tienda era cuestión de meses.",
      en: "Each product lived in Excel sheets made for editing by hand. Moving them to the store one by one would have taken months.",
    },
    work: {
      es: "Con Claude construí una herramienta que reconoce el tipo de cada hoja y la convierte. La carga final la preparé directamente con IA.",
      en: "With Claude I built a tool that recognises the type of each sheet and converts it. I prepared the final load directly with AI.",
    },
    result: {
      value: { es: "Más de 200 carpetas", en: "Over 200 folders" },
      label: { es: "Menos trabajo manual y menos errores. El método sirvió después en otro país.", en: "Less manual work and fewer mistakes. The method was later reused in another country." },
    },
    tools: ["claude", "excel", "javascript"],
  },
  {
    id: "report",
    name: { es: "El reporte mensual", en: "The monthly report" },
    problem: {
      es: "Cada mes llegaban las horas de varios equipos en archivos y formatos distintos.",
      en: "Every month, hours from several teams arrived in different files and formats.",
    },
    work: {
      es: "La IA reconoce y ordena los archivos. Un programa con reglas hace las cuentas y me avisa si falta algo. Yo lo pido por chat y lo reviso.",
      en: "AI recognises and sorts the files. A rule-based program does the maths and tells me if something is missing. I ask for it by chat and review it.",
    },
    result: {
      value: { es: "Menos de 1 hora", en: "Under 1 hour" },
      label: { es: "Con los archivos en mano. Antes se iba cerca de un día.", en: "Once the files are in. It used to take about a day." },
    },
    tools: ["claude", "python", "excel", "jira"],
  },
]);
