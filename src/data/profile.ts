import { profileSchema, type Profile } from "./schema";

/**
 * La bio cuenta la trayectoria desde producto (criterio de Sam, dic. 2026):
 * los anios de agilidad son el sitio desde el que trabajo lado a lado con
 * product managers y product owners, y no el centro del relato.
 *
 * Los parrafos se separan con dos saltos de linea.
 */
const bioEs = [
  "Soy ingeniero de telecomunicaciones. Empecé en Venezuela con proyectos de infraestructura y después programé el ERP que compartían las empresas de un holding. Ahí entendí cómo se lleva un proyecto y cómo se construye el software por dentro.",
  "En 2016 llegué a Chile y a una empresa de transporte. Primero aprendí el negocio desde operaciones y al año siguiente pasé a producto. Después fui Product Owner en una consultora y en una plataforma de chatbots, con clientes en Chile, Perú y México.",
  "En NTT DATA estuve casi seis años. Empecé como Product Manager para una compañía eléctrica y seguí como Scrum Master y Agile Lead en banca y telecomunicaciones. Trabajé lado a lado con product managers y product owners: los ayudaba en su día a día y les enseñaba qué hacer para que el equipo funcionara mejor. Así conocí por dentro negocios, productos y sectores muy distintos.",
  "En 2025 me mudé a Madrid para cursar un máster en Business Analytics e Inteligencia Artificial. Desde 2026 soy Product Manager del ecommerce global de Giunti Psychometrics, donde pongo todo eso en práctica: qué se prioriza y por qué, quién decide y cómo cada decisión llega a quien la necesita.",
  "Uso IA en mi trabajo diario y construyo mis propias apps con ella. Me interesa el producto con influencia estratégica real, donde las decisiones se toman con criterio.",
].join("\n\n");

const bioEn = [
  "I am a telecommunications engineer. I started in Venezuela on infrastructure projects, and then programmed the ERP shared by the companies of a holding. That is where I understood how a project is run and how software is built from the inside.",
  "In 2016 I arrived in Chile and joined a transport company. I first learned the business from operations and a year later moved into product. Then I was a Product Owner at a consultancy and on a chatbot platform, with clients in Chile, Peru and Mexico.",
  "I spent almost six years at NTT DATA. I started as a Product Manager for a power company and went on as Scrum Master and Agile Lead in banking and telecommunications. I worked side by side with product managers and product owners: I helped them day to day and taught them what to do so the team worked better. That is how I got to know very different businesses, products and industries from the inside.",
  "In 2025 I moved to Madrid for a master's degree in Business Analytics and Artificial Intelligence. Since 2026 I have been Product Manager of global ecommerce at Giunti Psychometrics, where I put all of that into practice: what gets prioritised and why, who decides and how each decision reaches the people who need it.",
  "I use AI in my daily work and build my own apps with it. I care about product with real strategic influence, where decisions are made with judgement.",
].join("\n\n");

export const profile: Profile = profileSchema.parse({
  name: "Samuel Ortega",
  // Recortada, con fondo transparente, a la medida del marco de Companion (100 x 118).
  photo: "/samuel-ortega.webp",
  headline: {
    es: "Product Manager de ecommerce multirregional. Creo claridad donde hay muchos mercados, varios países y ninguna estructura previa.",
    en: "Product Manager for multi-regional ecommerce. I create clarity where there are many markets, several countries and no structure in place.",
  },
  bio: { es: bioEs, en: bioEn },
  location: { es: "Madrid, España", en: "Madrid, Spain" },
  email: "samuelthomasortega@gmail.com",
  linkedin: "https://www.linkedin.com/in/ortegasamuel",
  github: "https://github.com/Samtho",
  // Decisiones de Sam: el telefono no se publica y el blog personal
  // (thepandoramachine.blogspot.com) no se enlaza por ahora.
  cvPath: "/cv-samuel-ortega.pdf",
  // Falta sacar la clave en web3forms.com. Sin ella el formulario se ve,
  // pero al enviar avisa de que no esta conectado y ofrece copiar el correo.
  formKey: undefined,
});
