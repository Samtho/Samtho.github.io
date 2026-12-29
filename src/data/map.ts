import { z } from "zod";
import { mapNodeSchema, type MapNode } from "./schema";

/**
 * El mapa de un Product Manager, pedido por Sam: vision antes que operativa,
 * al dia con lo que cambia la IA, y util tambien para el como guia.
 *
 * Aqui no se dice nunca que parte domina y cual no: es el mapa del oficio, no
 * una autoevaluacion. Donde lo ha vivido esta en la seccion de competencias.
 *
 * Las seis de "cycle" van en el orden del recorrido. Las de "core" van dentro.
 */
export const mapNodes: MapNode[] = z.array(mapNodeSchema).parse([
  {
    id: "vision",
    name: { es: "Visión", en: "Vision" },
    x: 50,
    y: 9,
    ring: "cycle",
    question: {
      es: "¿Qué queremos lograr, para quién y por qué nosotros?",
      en: "What do we want to achieve, for whom, and why us?",
    },
    topics: [
      { es: "Estrategia de producto", en: "Product strategy" },
      { es: "Posicionamiento", en: "Positioning" },
      { es: "Apuestas y renuncias", en: "Bets and trade-offs" },
    ],
    ai: {
      es: "Construir cuesta menos, así que elegir bien vale más. La ventaja viene de los datos propios, la distribución y la confianza.",
      en: "Building costs less, so choosing well is worth more. The advantage comes from your own data, distribution and trust.",
    },
  },
  {
    id: "discovery",
    name: { es: "Discovery", en: "Discovery" },
    x: 82,
    y: 29,
    ring: "cycle",
    question: {
      es: "¿Qué problema importa tanto que el cliente cambiaría lo que hace hoy?",
      en: "Which problem matters enough for customers to change what they do today?",
    },
    topics: [
      { es: "Entrevistas con clientes", en: "Customer interviews" },
      { es: "Árbol de oportunidades", en: "Opportunity trees" },
      { es: "Análisis de comportamiento", en: "Behaviour analysis" },
    ],
    ai: {
      es: "La IA agrupa cientos de comentarios en minutos. El tiempo que libera se usa para hablar con más clientes.",
      en: "AI groups hundreds of comments in minutes. The time it frees goes into talking to more customers.",
    },
  },
  {
    id: "prototype",
    name: { es: "Prototipado", en: "Prototyping" },
    x: 82,
    y: 71,
    ring: "cycle",
    question: {
      es: "¿Cuál es la forma más rápida de saber si la idea funciona?",
      en: "What is the fastest way to find out if the idea works?",
    },
    topics: [
      { es: "Prototipos funcionales", en: "Working prototypes" },
      { es: "Pruebas con usuarios", en: "User testing" },
      { es: "Construir con agentes", en: "Building with agents" },
    ],
    ai: {
      es: "Una idea se puede tocar el mismo día. El equipo conversa sobre algo que ya funciona y decide antes.",
      en: "You can touch an idea the same day. The team talks about something that already works and decides sooner.",
    },
  },
  {
    id: "quality",
    name: { es: "Evaluación", en: "Evaluation" },
    x: 50,
    y: 91,
    ring: "cycle",
    question: {
      es: "¿Cómo sabemos que es bueno antes de publicarlo?",
      en: "How do we know it is good before we ship it?",
    },
    topics: [
      { es: "Criterios de calidad", en: "Quality criteria" },
      { es: "Evals", en: "Evals" },
      { es: "Riesgo, sesgo y privacidad", en: "Risk, bias and privacy" },
    ],
    ai: {
      es: "Un producto con IA puede responder distinto cada vez. La calidad se define con ejemplos y se mide en cada cambio: eso es una eval.",
      en: "An AI product can answer differently each time. Quality is defined with examples and measured on every change: that is an eval.",
    },
  },
  {
    id: "launch",
    name: { es: "Lanzamiento", en: "Launch" },
    x: 18,
    y: 71,
    ring: "cycle",
    question: {
      es: "¿Quién tiene que enterarse y por qué le va a importar?",
      en: "Who needs to know, and why will they care?",
    },
    topics: [
      { es: "Go-to-market", en: "Go-to-market" },
      { es: "Precio y paquetes", en: "Pricing and packaging" },
      { es: "Adopción", en: "Adoption" },
    ],
    ai: {
      es: "Cada uso de un modelo cuesta dinero. Precio, velocidad y calidad se deciden juntos.",
      en: "Every use of a model costs money. Price, speed and quality are decided together.",
    },
  },
  {
    id: "outcomes",
    name: { es: "Resultados", en: "Outcomes" },
    x: 18,
    y: 29,
    ring: "cycle",
    question: {
      es: "¿Qué cambió para el cliente y para el negocio?",
      en: "What changed for the customer and for the business?",
    },
    topics: [
      { es: "Métrica principal", en: "North star metric" },
      { es: "Experimentos", en: "Experiments" },
      { es: "Retención", en: "Retention" },
    ],
    ai: {
      es: "Los datos se consultan conversando. La diferencia está en saber qué preguntar y qué decidir con la respuesta.",
      en: "Data can be queried in conversation. The difference is knowing what to ask and what to decide with the answer.",
    },
  },
  {
    id: "business",
    name: { es: "Negocio", en: "Business" },
    x: 50,
    y: 41,
    ring: "core",
    question: {
      es: "¿Cómo gana dinero la empresa y qué parte mueve el producto?",
      en: "How does the company make money, and which part does the product move?",
    },
    topics: [
      { es: "Modelo de negocio", en: "Business model" },
      { es: "Mercado y competencia", en: "Market and competition" },
      { es: "Costos y márgenes", en: "Costs and margins" },
    ],
    ai: {
      es: "Una función se copia en semanas. Hay que tener claro qué hace difícil copiar el producto entero.",
      en: "A feature gets copied in weeks. You need to be clear about what makes the whole product hard to copy.",
    },
  },
  {
    id: "people",
    name: { es: "Personas", en: "People" },
    x: 50,
    y: 59,
    ring: "core",
    question: {
      es: "¿Quién decide, quién construye y qué necesita cada uno para avanzar?",
      en: "Who decides, who builds, and what does each one need to move forward?",
    },
    topics: [
      { es: "Influencia", en: "Influence" },
      { es: "Narrativa", en: "Storytelling" },
      { es: "Alineación entre áreas", en: "Alignment across areas" },
    ],
    ai: {
      es: "Los equipos son más pequeños y abarcan más. Necesitan contexto compartido y decisiones claras.",
      en: "Teams are smaller and cover more ground. They need shared context and clear decisions.",
    },
  },
]);
