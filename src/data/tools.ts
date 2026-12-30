import { z } from "zod";
import { toolGroupSchema, type ToolGroup, type ToolWork } from "./schema";

/**
 * Las herramientas de Sam. Cada una tiene fuente: su CV, el programa del
 * master, sus posts, el codigo de la app donde se usa o lo que el mismo confirmo. `works` dice en cuales
 * de estos trabajos esta; si no se puede probar, se deja vacio.
 * El logo es public/tools/<id>.svg.
 */
export const toolGroups: ToolGroup[] = z.array(toolGroupSchema).parse([
  {
    id: "product",
    label: { es: "Llevar el producto", en: "Run the product" },
    tools: [
      {
        id: "jira",
        name: "Jira",
        use: { es: "Backlog, sprints y seguimiento con el equipo", en: "Backlog, sprints and tracking with the team" },
        works: ["pi-planning-lite"],
      },
      {
        id: "confluence",
        name: "Confluence",
        use: { es: "Documentar decisiones y acuerdos", en: "Document decisions and agreements" },
        works: ["pi-planning-lite"],
      },
      {
        id: "notion",
        name: "Notion",
        use: { es: "Organizar el MBA, el máster y Panoplia", en: "Organise the MBA, the master's and Panoplia" },
        works: ["panoplia", "master"],
      },
      {
        id: "figma",
        name: "Figma",
        use: { es: "Pantallas y prototipos, sobre todo en Giunti", en: "Screens and prototypes, mostly at Giunti" },
        works: [],
      },
      {
        id: "excel",
        name: "Excel",
        use: { es: "Lo uso a diario", en: "I use it every day" },
        works: ["the-movies-database", "master"],
      },
      {
        id: "postman",
        name: "Postman",
        use: { es: "Probar APIs, sobre todo en las integraciones de Kupos", en: "Test APIs, mostly for the integrations at Kupos" },
        works: [],
      },
      {
        id: "trello",
        name: "Trello",
        use: { es: "Tableros de tareas sencillos", en: "Simple task boards" },
        works: [],
      },
      {
        id: "miro",
        name: "Miro",
        use: { es: "Talleres y retrospectivas. Publiqué cinco plantillas", en: "Workshops and retrospectives. I published five templates" },
        works: ["panoplia", "pi-planning-lite", "master"],
      },
      {
        id: "mural",
        name: "Mural",
        use: { es: "Sesiones de trabajo a distancia", en: "Remote working sessions" },
        works: [],
      },
      {
        id: "magento",
        name: "Magento",
        use: { es: "La plataforma del ecommerce que llevo hoy", en: "The platform behind the ecommerce I run today" },
        works: [],
      },
    ],
  },
  {
    id: "data",
    label: { es: "Entender los datos", en: "Understand the data" },
    tools: [
      {
        id: "python",
        name: "Python",
        use: { es: "Análisis y modelos, del máster a mis apps", en: "Analysis and models, from the master's to my apps" },
        works: ["panoplia", "the-movies-database", "master"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        use: { es: "Consultas SQL y la base de datos de mis apps", en: "SQL queries and the database behind my apps" },
        works: ["map-posters", "panoplia", "master"],
      },
      {
        id: "pandas",
        name: "pandas",
        use: { es: "Limpiar y cruzar catálogos", en: "Clean and join catalogues" },
        works: ["panoplia", "the-movies-database", "master"],
      },
      {
        id: "scikit-learn",
        name: "scikit-learn",
        use: { es: "Entrenar y evaluar modelos", en: "Train and evaluate models" },
        works: ["panoplia", "the-movies-database", "master"],
      },
      {
        id: "power-bi",
        name: "Power BI",
        use: { es: "Modelos en estrella con DAX", en: "Star schemas with DAX" },
        works: ["panoplia", "master"],
      },
      {
        id: "azure",
        name: "Azure",
        use: { es: "La arquitectura en la nube del proyecto de máster", en: "The cloud architecture of my master's project" },
        works: ["panoplia", "master"],
      },
      {
        id: "google-analytics",
        name: "Google Analytics",
        use: { es: "Analítica web, en el máster", en: "Web analytics, during the master's" },
        works: ["master"],
      },
    ],
  },
  {
    id: "ai",
    label: { es: "Trabajar con IA", en: "Work with AI" },
    tools: [
      {
        id: "claude",
        name: "Claude",
        use: { es: "Mi día a día: skills propias y construcción de apps", en: "My daily driver: my own skills and building apps" },
        works: ["jano", "map-posters", "panoplia", "the-movies-database", "aura-closet", "pi-planning-lite", "master", "site"],
      },
      {
        id: "chatgpt",
        name: "ChatGPT",
        use: { es: "En el máster. Jano usa un modelo de OpenAI", en: "During the master's. Jano runs on an OpenAI model" },
        works: ["jano", "panoplia", "aura-closet", "master"],
      },
      {
        id: "gemini",
        name: "Gemini",
        use: { es: "En el máster y en el probador de Aura Closet", en: "During the master's and in the Aura Closet fitting room" },
        works: ["panoplia", "aura-closet", "master"],
      },
      {
        id: "notebooklm",
        name: "NotebookLM",
        use: { es: "Estudiar muchas fuentes a la vez", en: "Study many sources at once" },
        works: ["panoplia", "master"],
      },
      {
        id: "kimi",
        name: "Kimi",
        use: { es: "Hacer presentaciones", en: "Make presentations" },
        works: ["master"],
      },
      {
        id: "grok",
        name: "Grok",
        use: { es: "Otra de las que usé en el máster", en: "Another one I used during the master's" },
        works: ["master"],
      },
      {
        id: "mcp",
        name: "MCP",
        use: { es: "Conectar la IA a Power BI y a Miro", en: "Connect AI to Power BI and Miro" },
        works: ["the-movies-database", "aura-closet", "pi-planning-lite", "master"],
      },
      {
        id: "n8n",
        name: "n8n",
        use: { es: "Los flujos que mueven Jano por dentro", en: "The flows that run Jano on the inside" },
        works: ["jano", "master"],
      },
    ],
  },
  {
    id: "build",
    label: { es: "Construir apps", en: "Build apps" },
    tools: [
      {
        id: "nextjs",
        name: "Next.js",
        use: { es: "La base de casi todas mis apps", en: "The base of most of my apps" },
        works: ["jano", "map-posters", "master", "site"],
      },
      {
        id: "react",
        name: "React",
        use: { es: "Interfaces que se pueden tocar", en: "Interfaces you can touch" },
        works: ["jano", "map-posters", "panoplia", "the-movies-database", "site"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        use: { es: "Código que avisa antes de romperse", en: "Code that warns before it breaks" },
        works: ["jano", "map-posters", "panoplia", "the-movies-database", "master", "site"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        use: { es: "Prototipos de un solo archivo", en: "Single-file prototypes" },
        works: ["aura-closet", "pi-planning-lite"],
      },
      {
        id: "java",
        name: "Java",
        use: { es: "Programé un ERP al principio de mi carrera", en: "I programmed an ERP early in my career" },
        works: [],
      },
      {
        id: "supabase",
        name: "Supabase",
        use: { es: "Base de datos y búsqueda por significado", en: "Database and search by meaning" },
        works: ["jano", "map-posters", "master"],
      },
      {
        id: "stripe",
        name: "Stripe",
        use: { es: "Cobrar los pósters de Map Posters", en: "Take payments in Map Posters" },
        works: ["map-posters"],
      },
      {
        id: "maplibre",
        name: "MapLibre",
        use: { es: "Dibujar los mapas de Map Posters", en: "Draw the maps in Map Posters" },
        works: ["map-posters"],
      },
      {
        id: "echarts",
        name: "ECharts",
        use: { es: "Gráficos interactivos", en: "Interactive charts" },
        works: ["panoplia", "the-movies-database"],
      },
      {
        id: "github",
        name: "GitHub",
        use: { es: "Versionar y publicar, como esta página", en: "Version and publish, like this page" },
        works: ["jano", "map-posters", "panoplia", "the-movies-database", "aura-closet", "pi-planning-lite", "master", "site"],
      },
      {
        id: "playwright",
        name: "Playwright",
        use: { es: "Probar cada pantalla antes de publicar", en: "Test every screen before publishing" },
        works: ["map-posters", "the-movies-database", "site"],
      },
      {
        id: "vitest",
        name: "Vitest",
        use: { es: "Probar la lógica", en: "Test the logic" },
        works: ["map-posters", "the-movies-database", "site"],
      },
    ],
  },
]);

/** Los trabajos que se pueden elegir. Los de apps usan el id y el nombre de projects.ts. */
export const toolWorks: Array<{ id: ToolWork; name: { es: string; en: string } }> = [
  { id: "jano", name: { es: "Jano", en: "Jano" } },
  { id: "map-posters", name: { es: "Map Posters", en: "Map Posters" } },
  { id: "panoplia", name: { es: "Panoplia", en: "Panoplia" } },
  { id: "the-movies-database", name: { es: "The Movies Database", en: "The Movies Database" } },
  { id: "aura-closet", name: { es: "Aura Closet", en: "Aura Closet" } },
  { id: "pi-planning-lite", name: { es: "PI Planning Lite", en: "PI Planning Lite" } },
  { id: "master", name: { es: "El máster", en: "The master's" } },
  { id: "site", name: { es: "Esta página", en: "This page" } },
];
