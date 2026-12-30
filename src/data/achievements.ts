import { z } from "zod";
import { achievementSchema, type Achievement } from "./schema";

/**
 * Logros con la formula "logre X, medido con Y, haciendo Z": `title` lleva la
 * X; `figure`, la Y; `how`, la Z.
 *
 * Solo entra lo que tiene una fuente. Las cifras de Miro y de ADPList son del
 * 30 de diciembre de 2026: crecen, por eso las de Miro dicen "mas de".
 * Nada interno de Giunti: ni cifras ni proyectos.
 */
export const achievements: Achievement[] = z.array(achievementSchema).parse([
  {
    id: "ai-accuracy",
    icon: "target",
    figure: { es: "79", en: "79" },
    unit: "%",
    title: { es: "Acierto de una IA que clasifica productos", en: "Accuracy of an AI that classifies products" },
    place: { es: "Prueba propia", en: "My own test" },
    how: {
      es: "Contestar siempre lo mismo, sin pensar, ya acierta el 54%. La IA empezó en 68% y subió al darle ejemplos. Usé casi 300 fichas reales: la mitad para los ejemplos y la otra mitad para medir.",
      en: "Always giving the same answer, without thinking, already gets 54% right. The AI started at 68% and rose when I gave it examples. I used almost 300 real pages: half for the examples and the other half for measuring.",
    },
    proof: {
      label: { es: "Leer la prueba", en: "Read the test" },
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7507813810976595969/",
    },
  },
  {
    id: "bus-operators",
    icon: "bus",
    figure: { es: "+10", en: "+10" },
    title: { es: "Operadores de buses en una sola web", en: "Bus operators on a single site" },
    place: { es: "Kupos", en: "Kupos" },
    how: {
      es: "Diseñé y documenté las conexiones entre sistemas para vender sus pasajes. Coordiné al equipo de programación, que estaba en India.",
      en: "I designed and documented the connections between systems so their tickets could be sold. I coordinated the programming team, which was based in India.",
    },
  },
  {
    id: "miroverse",
    icon: "board",
    figure: { es: "+4.600", en: "+4,600" },
    title: { es: "Usos de mis plantillas", en: "Uses of my templates" },
    place: { es: "Miro", en: "Miro" },
    how: {
      es: "Publiqué cinco retrospectivas, con temas como Los Simpson. Suman más de 37.000 vistas.",
      en: "I published five retrospectives, with themes such as The Simpsons. They add up to more than 37,000 views.",
    },
    proof: {
      label: { es: "Ver las plantillas", en: "See the templates" },
      url: "https://miro.com/templates/profile/SamuelOrtega/",
    },
  },
  {
    id: "agility-index",
    icon: "rise",
    figure: { es: "3,6", en: "3.6" },
    unit: "/5",
    title: { es: "Índice de agilidad de los equipos de un banco", en: "Agility index of a bank's teams" },
    place: { es: "NTT DATA", en: "NTT DATA" },
    how: {
      es: "Antes era 3,1. Ayudé a subirlo con más de 50 sesiones de planificación y retrospectiva.",
      en: "It used to be 3.1. I helped raise it with more than 50 planning and retrospective sessions.",
    },
  },
  {
    id: "mentoring",
    icon: "talk",
    figure: { es: "19", en: "19" },
    title: { es: "Sesiones de mentoría", en: "Mentoring sessions" },
    place: { es: "ADPList", en: "ADPList" },
    how: {
      es: "Acompañé a 9 personas de 6 países en agilidad y métricas de producto. La valoración media es de 4,5 sobre 5, con 4 reseñas.",
      en: "I supported 9 people from 6 countries on agile and product metrics. The average rating is 4.5 out of 5, from 4 reviews.",
    },
    proof: {
      label: { es: "Ver mi perfil de mentor", en: "See my mentor profile" },
      url: "https://adplist.org/mentors/samuel-ortega-olivares",
    },
  },
  {
    id: "teaching",
    icon: "teach",
    figure: { es: "3", en: "3" },
    title: { es: "Públicos muy distintos a los que enseñé", en: "Very different audiences I have taught" },
    place: { es: "Talleres y voluntariado", en: "Workshops and volunteering" },
    how: {
      es: "Una unidad de Telefónica, en un taller de Scrum con dos colegas. Scrum Masters, sobre métricas. Niños, que aprendían a programar con Scratch.",
      en: "A Telefónica business unit, in a Scrum workshop with two colleagues. Scrum Masters, about metrics. Children, who were learning to program with Scratch.",
    },
    proof: {
      label: { es: "Ver el taller", en: "See the workshop" },
      url: "https://www.linkedin.com/feed/update/urn:li:activity:6841069819790426112/",
    },
  },
]);
