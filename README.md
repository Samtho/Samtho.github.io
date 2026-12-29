# samtho.github.io

Portfolio personal de Samuel Ortega: una sola página, en blanco, que cuenta quién
es, qué ha hecho y cómo trabaja, con las aplicaciones usables dentro de la web.

Sitio estático en Next.js, bilingüe, desplegado en GitHub Pages con Actions.

- Español: <https://samtho.github.io>
- Inglés: <https://samtho.github.io/en/>

El contexto completo del proyecto (stack, restricciones y reglas de contenido)
está en [`CLAUDE.md`](CLAUDE.md). Este README explica solo cómo editarlo.

## Empezar

```bash
npm install
npm run dev            # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Export estático a `./out` |
| `npm run preview` | Sirve `./out` en <http://localhost:4180> |
| `npm run test` | Tests unitarios (Vitest) |
| `npm run test:e2e` | Tests end to end (Playwright) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Chequeo de tipos |

Para los tests end to end hace falta el navegador una sola vez:
`npx playwright install chromium`.

## Añadir una app

Todo el contenido vive en `src/data/`. Para publicar una app nueva se edita
**solo** `src/data/projects.ts`: se añade un objeto al array y aparece sola en la
sección de apps y en las competencias de sus tags, en los dos idiomas. La captura
se genera con `npm run thumbs`.

```ts
{
  id: "mi-app",                       // tambien es el hash: /#mi-app
  group: "apps",                      // "apps" | "ai"
  name: "Mi App",
  tagline: { es: "Una frase de qué hace.", en: "One line on what it does." },
  year: "2026",
  problem: { es: "Qué duele.", en: "What hurts." },
  role: { es: "Mi papel.", en: "My part." },
  decision: { es: "La decisión que la define.", en: "The call that defines it." },
  stack: ["Next.js", "TypeScript"],
  tags: ["delivery"],                 // del enum de COMPETENCY_TAGS
  liveUrl: "https://ejemplo.com",     // opcional
  repoUrl: "https://github.com/...",  // opcional
  embeds: [                           // vacio si no se embebe
    { label: { es: "Aplicación", en: "Application" }, url: "https://ejemplo.com" },
  ],
  related: "otra-app",                // opcional, enlaza dos paneles hermanos
  confidential: false,
  source: "personal",                 // "personal" | "academic" | "employer"
}
```

### Antes de embeber una app, mírala

El embed pone la aplicación a un clic de un recruiter. Comprueba que la versión
publicada no arrastra datos reales de ningún empleador: nombres de personas,
clientes, costes o métricas de negocio. Si los arrastra, no se embebe.

### Los embeds son perezosos, y no es negociable

El iframe se monta al pulsar "Usar aquí", nunca antes.
Cargar seis aplicaciones de golpe hunde Lighthouse, que es el motivo de la
regla. Un test e2e comprueba que no hay ningún iframe antes de pulsar.

### La regla de confidencialidad

**Nada de un empleador se publica.** No es una recomendación: el esquema la
comprueba al parsear, así que un dato que la incumpla rompe el build antes de
llegar a producción.

1. Un proyecto con `source: "employer"` tiene que llevar `confidential: true`.
   El esquema rechaza la combinación contraria.
2. Un proyecto público no puede mencionar ningún término de `CONFIDENTIAL_TERMS`
   (en `src/data/schema.ts`) en su `name`, `tagline` ni `description`. Ahí están
   los empleadores, sus sistemas internos y sus clientes.
3. La lista negra aplica **solo a `projects`**. La timeline sí puede nombrar
   empleadores: el historial laboral es público.
4. La interfaz nunca lee el array directo, solo `publicProjects()`, que filtra
   lo confidencial.

Si añades un cliente o un sistema interno que no debe salir nunca, mételo en
`CONFIDENTIAL_TERMS`. La comparación ignora mayúsculas y tildes, y busca
palabras completas.

## Otros archivos de contenido

| Archivo | Qué contiene |
|---|---|
| `src/data/profile.ts` | Nombre, titular, bio, contacto, ruta del CV y de la foto |
| `src/data/timeline.ts` | Trabajo, formación y certificaciones |
| `src/data/capabilities.ts` | Las siete competencias |
| `src/data/method.ts` | Los tres pasos de método |
| `src/data/metrics.ts` | Los números de la trayectoria |
| `src/data/faq.ts` | Preguntas de recruiter |
| `src/data/fault.ts` | El sistema de ejemplo donde se busca la causa |
| `src/data/demos.ts` | Los ejemplos inventados de las skills |
| `src/i18n/dictionaries/` | Textos de interfaz, no contenido |

Todos validan con Zod al importarse, así que un dato mal formado rompe el build
y no la página.

## Huecos pendientes

Un hueco escrito como `[por definir]` rompe el build: no puede llegar publicado.

- **Foto**: se guarda en `public/` y se apunta en `profile.photo`.
- **CV**: `public/cv-samuel-ortega.pdf`. El botón de descarga aparece solo.

## Despliegue

Cada push a `main` dispara `.github/workflows/deploy.yml`, que genera los tipos
de rutas, comprueba tipos, pasa los tests, construye y publica `./out`.
Si algo falla, no se publica nada.
