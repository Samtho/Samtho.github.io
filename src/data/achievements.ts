import { z } from "zod";
import { achievementSchema, type Achievement } from "./schema";

/**
 * Logros con la formula "logre X, medido con Y, haciendo Z": `result` lleva la
 * X y la Y; `how`, la Z. Las cifras van entre asteriscos y la pagina las resalta.
 *
 * Solo entra lo que tiene una fuente. Las cifras de Miro y de ADPList son del
 * 30 de diciembre de 2026: crecen, por eso las de Miro dicen "mas de".
 * Nada interno de Giunti: ni cifras ni proyectos.
 */
export const achievements: Achievement[] = z.array(achievementSchema).parse([
  {
    id: "miroverse",
    figure: { es: "+4.600", en: "+4,600" },
    label: { es: "usos de mis plantillas", en: "uses of my templates" },
    visual: {
      kind: "bars",
      caption: { es: "Usos de cada plantilla. Miro redondea la primera.", en: "Uses of each template. Miro rounds the first one." },
      max: 3000,
      rows: [
        { label: { es: "Los Simpson", en: "The Simpsons" }, value: 3000, main: true },
        { label: { es: "La casa de papel", en: "Money Heist" }, value: 708, main: false },
        { label: { es: "Premios de cine", en: "Academy Awards" }, value: 674, main: false },
        { label: { es: "Movistar", en: "Movistar" }, value: 254, main: false },
        { label: { es: "Loki", en: "Loki" }, value: 40, main: false },
      ],
    },
    result: {
      es: "Mis plantillas de retrospectiva se han usado más de *4.600* veces en Miro.",
      en: "My retrospective templates have been used more than *4,600* times on Miro.",
    },
    how: {
      es: "Publiqué cinco, con temas como Los Simpson o La casa de papel, para que el equipo tenga ganas de revisar cómo trabaja. Suman más de 37.000 vistas.",
      en: "I published five, with themes such as The Simpsons or Money Heist, so teams feel like reviewing how they work. They add up to more than 37,000 views.",
    },
    proof: {
      label: { es: "Ver las plantillas", en: "See the templates" },
      url: "https://miro.com/templates/profile/SamuelOrtega/",
    },
  },
  {
    id: "bus-operators",
    figure: { es: "+10", en: "+10" },
    label: { es: "operadores conectados", en: "operators connected" },
    visual: {
      kind: "merge",
      caption: { es: "Cada operador tenía su propio sistema. Todos acabaron en una sola web.", en: "Each operator had its own system. They all ended up on a single site." },
      count: 10,
    },
    result: {
      es: "Integré a más de *10* operadores de buses para vender sus pasajes en una sola web.",
      en: "I integrated more than *10* bus operators so their tickets could be sold on a single site.",
    },
    how: {
      es: "En Kupos diseñé y documenté las conexiones entre sistemas. Coordiné al equipo de programación, que estaba en India.",
      en: "At Kupos I designed and documented the connections between systems. I coordinated the programming team, which was based in India.",
    },
  },
  {
    id: "ai-accuracy",
    figure: { es: "79%", en: "79%" },
    label: { es: "de acierto con IA", en: "accuracy with AI" },
    visual: {
      kind: "bars",
      caption: { es: "Aciertos según lo que recibe la IA", en: "Accuracy by what the AI is given" },
      max: 100,
      suffix: "%",
      rows: [
        { label: { es: "Responder siempre lo más común", en: "Always giving the most common answer" }, value: 54, main: false },
        { label: { es: "Con la definición de cada categoría", en: "With the definition of each category" }, value: 68, main: false },
        { label: { es: "Con ejemplos de cada categoría", en: "With examples of each category" }, value: 79, main: true },
      ],
    },
    result: {
      es: "Subí de *68%* a *79%* el acierto de una IA que clasifica fichas de producto.",
      en: "I raised the accuracy of an AI that classifies product pages from *68%* to *79%*.",
    },
    how: {
      es: "Agregué a la pregunta ejemplos de cada categoría. La prueba fue con un catálogo real de casi 300 fichas y medí el resultado en la mitad que no usé para los ejemplos.",
      en: "I added examples of each category to the question. The test used a real catalogue of almost 300 pages and I measured the result on the half I had not used for the examples.",
    },
    proof: {
      label: { es: "Leer la prueba", en: "Read the test" },
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7507813810976595969/",
    },
  },
  {
    id: "agility-index",
    figure: { es: "3,6", en: "3.6" },
    label: { es: "de 5 en agilidad", en: "out of 5 in agility" },
    visual: {
      kind: "bars",
      caption: { es: "Índice de agilidad de los equipos, sobre 5", en: "Agility index of the teams, out of 5" },
      max: 5,
      rows: [
        { label: { es: "Antes", en: "Before" }, value: 3.1, main: false },
        { label: { es: "Después", en: "After" }, value: 3.6, main: true },
      ],
    },
    result: {
      es: "Ayudé a subir de *3,1* a *3,6* sobre 5 el índice de agilidad de los equipos de un banco.",
      en: "I helped raise the agility index of a bank's teams from *3.1* to *3.6* out of 5.",
    },
    how: {
      es: "Facilité más de 50 sesiones de planificación y retrospectiva en NTT DATA, con los equipos coordinados entre sí mediante Scrum of Scrums.",
      en: "I facilitated more than 50 planning and retrospective sessions at NTT DATA, with the teams coordinated through Scrum of Scrums.",
    },
  },
  {
    id: "mentoring",
    figure: { es: "19", en: "19" },
    label: { es: "sesiones de mentoría", en: "mentoring sessions" },
    visual: {
      kind: "dots",
      caption: { es: "Cada punto es una sesión", en: "Each dot is one session" },
      count: 19,
    },
    result: {
      es: "Acompañé a *9* personas de *6* países en *19* sesiones de mentoría.",
      en: "I supported *9* people from *6* countries over *19* mentoring sessions.",
    },
    how: {
      es: "Fueron 765 minutos en ADPList, sobre agilidad y métricas de producto. La valoración media es de 4,5 sobre 5, con 4 reseñas.",
      en: "That was 765 minutes on ADPList, about agile and product metrics. The average rating is 4.5 out of 5, from 4 reviews.",
    },
    proof: {
      label: { es: "Ver mi perfil de mentor", en: "See my mentor profile" },
      url: "https://adplist.org/mentors/samuel-ortega-olivares",
    },
  },
  {
    id: "teaching",
    figure: { es: "3", en: "3" },
    label: { es: "públicos a los que enseñé", en: "audiences I have taught" },
    visual: {
      kind: "pairs",
      caption: { es: "A quién le enseñé y qué", en: "Who I taught and what" },
      rows: [
        { label: { es: "Una unidad de Telefónica", en: "A Telefónica business unit" }, text: { es: "Scrum, en un taller de dos días", en: "Scrum, in a two-day workshop" } },
        { label: { es: "Scrum Masters", en: "Scrum Masters" }, text: { es: "Métricas para decidir mejor", en: "Metrics for better decisions" } },
        { label: { es: "Niños", en: "Children" }, text: { es: "Programación con Scratch", en: "Programming with Scratch" } },
      ],
    },
    result: {
      es: "Enseñé lo que sé a *3* públicos muy distintos.",
      en: "I taught what I know to *3* very different audiences.",
    },
    how: {
      es: "El taller de Telefónica lo impartí con dos colegas. A los niños les enseñé como voluntario de la fundación de NTT DATA.",
      en: "I ran the Telefónica workshop with two colleagues. I taught the children as a volunteer at the NTT DATA foundation.",
    },
    proof: {
      label: { es: "Ver el taller", en: "See the workshop" },
      url: "https://www.linkedin.com/feed/update/urn:li:activity:6841069819790426112/",
    },
  },
]);
