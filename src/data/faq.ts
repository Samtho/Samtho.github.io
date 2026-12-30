import { z } from "zod";
import { faqItemSchema, type FaqItem } from "./schema";

/**
 * Las preguntas que hace todo recruiter en los primeros cinco minutos.
 *
 * La de disponibilidad se quito a proposito: Sam esta empleado y esa
 * respuesta no compensa el riesgo de publicarla. Por lo mismo no se pregunta que
 * rol busca, sino hacia donde va su carrera.
 */
export const faq: FaqItem[] = z.array(faqItemSchema).parse([
  {
    id: "direction",
    question: {
      es: "¿Hacia dónde va tu carrera?",
      en: "Where is your career heading?",
    },
    answer: {
      es: "Hacia productos donde la IA cambia de verdad cómo trabaja la gente y donde producto participa en las decisiones del negocio. Hoy lo pongo en práctica en el ecommerce global de Giunti Psychometrics. Si tienes entre manos un reto así, escríbeme: siempre me interesa conversarlo.",
      en: "Towards products where AI truly changes how people work and where product takes part in business decisions. Today I put that into practice in global ecommerce at Giunti Psychometrics. If you have a challenge like that on your hands, write to me: I am always interested in talking it through.",
    },
  },
  {
    id: "ai-products",
    question: {
      es: "¿Qué experiencia tienes con productos de IA?",
      en: "What is your experience with AI products?",
    },
    answer: {
      es: "Diseño y publico mis propias apps con IA, automaticé tareas en mi trabajo y medí cuánto acierta un modelo antes de usarlo. Debajo hay más de diez años entre producto y agilidad: entender el problema, decidir qué entra y llevarlo a producción con un equipo.",
      en: "I design and publish my own AI apps, I automated tasks at work and I measured how often a model is right before using it. Underneath there are more than ten years between product and agile: understanding the problem, deciding what goes in and shipping it with a team.",
    },
  },
  {
    id: "work-mode",
    question: {
      es: "¿En qué modalidad trabajas?",
      en: "What working arrangement do you want?",
    },
    answer: {
      es: "Remoto, con disponibilidad para viajar. He coordinado equipos en tres países y sé lo que cuesta que eso funcione.",
      en: "Remote, with availability to travel. I have coordinated teams across three countries and I know what it takes to make that work.",
    },
  },
  {
    id: "industries",
    question: {
      es: "¿En qué industrias te mueves mejor?",
      en: "Which industries do you know best?",
    },
    answer: {
      es: "Ecommerce, banca, utilities, telecomunicaciones, transporte y evaluación psicométrica.",
      en: "Ecommerce, banking, utilities, telecommunications, transport and psychometric assessment.",
    },
  },
  {
    id: "languages",
    question: {
      es: "¿En qué idiomas trabajas?",
      en: "Which languages do you work in?",
    },
    answer: {
      es: "Español nativo e inglés C1.",
      en: "Native Spanish and C1 English.",
    },
  },
]);
