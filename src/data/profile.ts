import { profileSchema, type Profile } from "./schema";

/**
 * La bio cuenta la trayectoria desde producto (criterio de Sam, dic. 2026):
 * los anios de agilidad son el sitio desde el que trabajo lado a lado con
 * product managers y product owners, y no el centro del relato.
 *
 * Los parrafos se separan con dos saltos de linea.
 */
const bioEs = [
  "Empecé como ingeniero de telecomunicaciones en Venezuela. Cables, protocolos, infraestructura: el tipo de trabajo donde si algo se rompe te enteras al instante. De ahí me quedó una idea que sigo aplicando: cuando algo falla hay una causa, y encontrarla vale más que parchear el síntoma.",
  "Después pasé a producto. Fui Product Owner técnico en una startup de transporte, Product Owner en una plataforma de chatbots y Product Manager con un cliente de utilities.",
  "En NTT DATA estuve casi seis años. Desde los roles de agilidad trabajé lado a lado con product managers y product owners: los ayudaba en su día a día y les enseñaba qué hacer para que el equipo funcionara mejor y fuera más productivo. Así conocí por dentro negocios, productos y sectores muy distintos, también en empresas grandes.",
  "En 2025 me mudé a Madrid para cursar un máster en Business Analytics e Inteligencia Artificial. En 2026 entré en Giunti Psychometrics como Product Owner del ecommerce global, donde pongo todo eso en práctica: quién es dueño de qué, qué se prioriza y por qué, y cómo cada decisión llega a la persona correcta.",
  "Hoy uso IA en mi trabajo diario y construyo mis propias apps con ella. Hacia dónde voy: un entorno donde producto tenga influencia estratégica real y donde las decisiones se tomen con criterio.",
].join("\n\n");

const bioEn = [
  "I started out as a telecommunications engineer in Venezuela. Cables, protocols, infrastructure: the kind of work where you find out the instant something breaks. It left me with an idea I still apply: when something fails there is a cause, and finding it is worth more than patching the symptom.",
  "Then I moved into product. I was a technical Product Owner at a transport startup, a Product Owner on a chatbot platform and a Product Manager with a utilities client.",
  "I spent almost six years at NTT DATA. From agile roles I worked side by side with product managers and product owners: I helped them day to day and taught them what to do so the team worked better and got more done. That is how I got to know very different businesses, products and industries from the inside, large companies included.",
  "In 2025 I moved to Madrid for a master's degree in Business Analytics and Artificial Intelligence. In 2026 I joined Giunti Psychometrics as Product Owner of the global ecommerce channel, where I put all of that into practice: who owns what, what gets prioritised and why, and how each decision reaches the right person.",
  "Today I use AI in my daily work and build my own apps with it. Where I am heading: an environment where product has real strategic influence and where decisions are made with judgement.",
].join("\n\n");

export const profile: Profile = profileSchema.parse({
  name: "Samuel Ortega",
  // Opcion A de la ficha. El puesto es Product Owner; el titular del hero
  // dice Product Manager, igual que en su LinkedIn.
  headline: {
    es: "Product Manager de ecommerce multirregional. Creo claridad donde hay muchos mercados, varios países y ninguna estructura previa.",
    en: "Product Manager for multi-regional ecommerce. I create clarity where there are many markets, several countries and no structure in place.",
  },
  bio: { es: bioEs, en: bioEn },
  location: { es: "Madrid, España", en: "Madrid, Spain" },
  email: "stortega.11@gmail.com",
  linkedin: "https://www.linkedin.com/in/ortegasamuel",
  github: "https://github.com/Samtho",
  // Decisiones de Sam: el telefono no se publica y el blog personal
  // (thepandoramachine.blogspot.com) no se enlaza por ahora.
  cvPath: "/cv-samuel-ortega.pdf",
});
