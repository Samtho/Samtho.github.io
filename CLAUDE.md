# CLAUDE.md

Contexto permanente del proyecto. Léelo entero antes de escribir código.

## Qué es esto

Portfolio web personal de Samuel Ortega, Product Manager en Madrid.
Es la URL que va en su CV. **Es una sola página que cuenta quién es, qué ha hecho
y cómo trabaja, y casi todo se puede tocar.** (v3, diciembre de 2026: sustituye a
la aplicación con barra lateral y paneles, que sigue en el historial de git.)

Audiencia: hiring managers, recruiters y contactos profesionales que dedican
90 segundos a la página antes de decidir si siguen leyendo.

URL final: https://samtho.github.io

## Stack

- Next.js 16, App Router, Turbopack
- TypeScript en modo strict
- CSS propio, sin Tailwind ni librería de componentes: `src/styles/system/` es la copia del design system de Sam y
  `src/app/globals.css` lleva solo lo del portafolio
- Zod para validar los datos de contenido
- Vitest para tests unitarios, Playwright para end to end
- Deploy: GitHub Pages vía GitHub Actions

No hay backend, base de datos, auth ni pagos. Es un sitio estático.

## Restricciones de build

El sitio se exporta como estático. Esto NO es negociable y condiciona todo:

```ts
// next.config.ts
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
}
```

Consecuencias que debes respetar siempre:

- Prohibido: route handlers, server actions, middleware, ISR, `revalidate`,
  `next/image` con loader remoto, `redirect()` en server components.
- Todo dato viene de archivos TypeScript en `src/data/`, resueltos en build time.
- Cualquier interactividad va en client components marcados con `'use client'`.
- `public/.nojekyll` debe existir o GitHub Pages ignorará las carpetas `_next`.

## Reglas de contenido

### 1. Confidencialidad

Regla dura, se valida con un test automático.

**Permitido:**
- Nombrar a Giunti Psychometrics y NTT DATA como empleadores, con rol, fechas
  y una descripción genérica de responsabilidades. Esto es historial laboral público.
- Panoplia: es trabajo del máster en INESDI y hay permiso explícito para publicarlo.
- Los side projects propios (tracker de suscripciones, previsualizador de LinkedIn,
  bookmark manager, editor de CV, posters de mapas, closet virtual, Verbolario).

**Prohibido, sin excepción:**
- Cualquier proyecto, caso de éxito, captura, métrica, diagrama, nombre de sistema
  interno o documento de Giunti en la sección de proyectos.
- Datos de clientes, ventas, roadmap o arquitectura de cualquier empleador.

Todo elemento del array `projects` lleva el campo `confidential: boolean`.
Solo se renderiza lo que tiene `confidential: false`. El test
`tests/confidentiality.test.ts` falla el build si algo se cuela.

### 2. Nunca inventes datos

Si no tienes una cifra, una fecha o un logro concreto, escribe literalmente
`TODO: Sam debe rellenar` en el campo. No inventes métricas de impacto,
porcentajes, tamaños de equipo ni resultados. Una página con números falsos
es un riesgo real en una entrevista.

### 3. Bilingüe español e inglés

Español en la raíz `/`, inglés en `/en`. El español es el idioma por defecto.

Separación de responsabilidades:

- **Contenido** (descripciones de proyectos, bullets de la timeline, FAQ):
  vive en `src/data/` con la forma `{ es: string, en: string }`, validada con Zod.
- **Chrome de interfaz** (labels de botones, títulos de sección, aria-labels):
  vive en `src/i18n/dictionaries/es.json` y `en.json`.

Un test verifica que ningún campo bilingüe tiene una de las dos versiones vacía.

## Arquitectura

No se usa librería de i18n ni segmento dinámico `[locale]`. Dos rutas explícitas
que renderizan el mismo shell con un locale distinto. Es más simple, evita la
gimnasia de redirects en export estático y deja el español en la raíz.

### Una página, una idea por sección

| Ancla | Sección | Qué se toca |
|---|---|---|
| `#overview` | Portada | El dial que recorre la trayectoria |
| `#about` | Cómo llegué a producto | Girar el carnet, recorrer el mapa |
| `#achievements` | Mis logros, en números | Pasar las tarjetas de lado |
| `#apps` | Apps | Elegir una y usarla dentro de la página |
| `#capabilities` | Un Product Manager que sabe de... | Cambiar la palabra y ver las pruebas |
| `#method` | Cómo trabajo | El mapa de un Product Manager |
| `#mis-skills` | Sistema de IA | Escribir un texto, armar un sprint, convertir una petición o una reunión |
| `#timeline` | Trayectoria completa | Desplegar cada puesto, ver certificados |
| `#tools` | Con qué trabajo | Tocar una, o elegir un trabajo y ver con qué se hizo |
| `#faq`, `#contact` | Preguntas y contacto | Desplegar, enviar el formulario, copiar el correo |

Las anclas son las de la versión anterior, para no romper enlaces ya compartidos.
El id de una app (`/#jano`) la abre en la sección de apps. El conmutador de
idioma conserva el ancla.

### El dial (`src/lib/dial.ts`)

Reparte los meses entre etapas sin huecos ni solapes: manda el trabajo más
reciente, después la formación en curso. La onda se ensucia cerca de la frontera
entre dos etapas y se limpia dentro de cada una. El extremo derecho es el mes en
que se construye el sitio.

### El relato va desde producto

Criterio de Sam: el hilo es producto. Los años de agilidad se cuentan como el
sitio desde el que trabajó lado a lado con product managers y product owners,
ayudándolos y enseñándoles.

En Giunti el rol es Product Manager, igual que en su LinkedIn. NTT DATA va partida en
tres etapas (Product Manager, Scrum Master, Agile Lead) porque son trabajos
distintos. Las fechas y cargos del resto salen de su LinkedIn.

### La foto que acompaña (`src/components/Companion.tsx`)

Baja por el margen izquierdo con la lectura y dice qué se puede tocar en cada
sección. Desde 1100px `.wrap` le reserva el margen (`--rail`); por debajo va en la cabecera.
Foto y contenido se centran juntos: `--edge` es el mismo aire a los dos lados.
El anillo es la misma señal del dial. Sin movimiento deja de pintar. Usa
`profile.photo`, que debe ser un retrato recortado con fondo transparente;
la actual sale de un original de 200 px.

### Los casos (`src/data/cases.ts`)

Trabajos de Sam en Giunti, dentro de "Cómo trabajo": un panel abierto y los demás plegados al lado (`Cases.tsx`). Es a propósito
distinto de las pestañas de las apps. Sam lo quiere compacto y con poco texto: dos frases, un resultado y un dibujo. Irá sumando
casos; con cinco o más hay que estrechar los plegados.

Ni nombres, ni sistemas internos, ni cifras de negocio. Un test solo deja pasar las cifras que Sam aprobó: más de 200 carpetas
(son productos públicos) y menos de una hora frente a cerca de un día (lo cuenta él, sin medición). Del catálogo no se dice que
la herramienta se usara para la carga final: esa carga se preparó directamente con IA.

Los dibujos (`CaseScene.tsx`) son SVG con CSS, parten del final para que se entiendan sin movimiento, se pueden parar. Sin
notas que aclaren que son ilustraciones: Sam no las quiere.

### Lo que lee una IA

Lo que se descubre al tocar va también en el HTML: las siete habilidades, el uso de cada herramienta y la trayectoria con lo
más reciente primero. La ficha JSON-LD (`metadata.ts`) sale de los datos. Un test e2e lee el HTML sin ejecutar nada.

### El carnet (`src/components/Badge.tsx`)

Cuelga de una cinta en V, como la de un cuello, con el nombre: el texto baja por un lado y sube por el otro. Corre sin parar salvo con el puntero encima o con
movimiento reducido. Sam lo pidió, igual que la cinta casi negra con el cargo en rojo y la franja del carnet en ese mismo tono. Las mayúsculas y las cifras del carnet imitan
el objeto: son la excepción a las reglas de diseño. Se gira al tocarlo o con el botón; la cara
que no se ve queda `inert`. Se inclina hacia el puntero y el brillo y el sello lo siguen. La experiencia y el número salen del primer trabajo de
`timeline.ts`. El código de barras es Code 39 de verdad (`lib/barcode.ts`). Nunca lleva
nada que sugiera búsqueda de empleo, ni teléfono. Lleva el enlace a LinkedIn, que también está en la portada. Sam quiere sus
esquinas así de redondas, aunque una tarjeta real las tenga menos.

### Los logos del dial (`public/logos/`)

Cada etapa abre un hueco en el centro de la señal y ahí aparece su logo
(`orgLogo` en `timeline.ts`). Salen de la web de cada empresa, el del BCV de
Wikimedia Commons y el de Inelectra de LinkedIn. Van en su color: es la única
excepción al tono único, junto a la foto y las capturas de las apps. Antes de
añadir uno hay que mirarlo: LinkedIn mostraba el de otra empresa en el BCV.

Los de estudios y certificaciones aparecen al pasar por su fila. Salen de la web de cada institución, salvo UCAB, Kaplan
y Alberta (Wikipedia) y OKR Institute (del propio certificado). Kaplan cambió de marca: se usa la de cuando Sam estudió.
Toda entrada de `timeline.ts` lleva logo: hay test.

### El mapamundi (`src/components/WorldMap.tsx`)

Países con cuya gente ha trabajado Sam, contados por él (`data/countries.ts`). No es la lista de mercados de ningún
empleador. La lista de nombres dice lo mismo que el mapa, para teclado y teléfono. Las siluetas las genera
`scripts/world.mjs`; un país nuevo se añade en los dos sitios.

### La caja de herramientas (`src/data/tools.ts`)

Solo entra lo que tiene fuente: CV, programa del máster, posts de Sam, el código de la app o lo que él confirma. `works` dice en qué trabajos
se usó cada una (Sam las revisó una a una el 30 de diciembre de 2026) y un test lo cruza con el `stack` de `projects.ts`. En reposo todos los logos van en el azul de la página;
el color aparece al tocarlos. Vienen de SVG Logos y Simple Icons (CC0) y Devicon (MIT), y el de Excel de VSCode Icons (MIT), en `public/tools/<id>.svg`.
Sin barras ni niveles de dominio: no se pueden defender en una entrevista. Sam la quiere corta: en escritorio cabe
entera en una pantalla, con el nombre siempre a la vista. Tableau quedó fuera porque casi no lo usó.
En el teléfono no se elige trabajo, porque encendería logos fuera de la vista.

### Los logros (`src/data/achievements.ts`)

Fórmula de Google: logré X (`title`), medido con Y (`figure`), haciendo Z (`how`). Solo
entra lo que tiene fuente y nada interno de Giunti: hay test. Las cifras de Miro y ADPList
son del 30 de diciembre de 2026.

Son tarjetas en una pista que se recorre de lado, con botones, arrastrando o con el dedo. La
rueda vertical nunca mueve la pista: Sam lo vio en otra web y le resultó raro.

Los iconos (`AchievementIcon.tsx`) están hechos por piezas: las que llevan `data-move` se animan al pasar por la
tarjeta, o al activarse donde no hay ratón.

### El mapa (`src/data/map.ts`)

Es el mapa del oficio, no una autoevaluación. Nunca dice ni insinúa qué parte
domina Sam y cuál no.

### Las pruebas de skills (`src/components/SkillDemo.tsx`)

Cuatro, todas en el navegador y sin llamar a ninguna IA. Las cuatro aceptan
material de quien visita y al abrir cada una cambia el consejo de la foto (`lib/skill.ts`).

- Detector (`lib/tics.ts`, reglas en `data/tics.ts`): marca costumbres de escritura y
  arregla las que caben en una regla (`fixes`). Dice que no demuestra autoría: esa frase no se quita.
- Sprint (`lib/sprint.ts`): ordena por WSJF peticiones de una app inventada y las que se agreguen.
- Petición y reunión (`lib/basic.ts`, pistas en `data/clues.ts`): el ejemplo enseña el
  resultado de la skill completa. Un texto propio pasa por reglas que solo citan lo escrito
  y la página avisa de que es la versión básica.

Ningún ejemplo sale del trabajo en un empleador.

### El formulario de contacto (`src/lib/form.ts`)

Envía por Web3Forms, porque el sitio no tiene servidor. La clave (`formKey` en
`profile.ts`) es pública por diseño. Va plegado por defecto. Conectado el 30 de diciembre de 2026. Prohibido `mailto:` en toda la página: un test lo comprueba. Los tests
nunca envían un mensaje de verdad.

### El CV

No se publica por ahora (decisión de Sam). No añadir el PDF al repositorio sin que lo pida: es público. El botón solo aparece si
existe el archivo de `profile.cvPath`.

### Los certificados (`public/certs/`)

Salen de los archivos que Sam tiene en LinkedIn. Antes de añadir uno hay que
mirarlo: no puede llevar número de documento, dirección ni otro dato privado. Una
certificación caducada lleva `end` y se publica con su periodo de vigencia.

### Los embeds son perezosos, siempre

**El iframe no existe hasta pulsar "Usar aquí".** Sin esto se cae Lighthouse. Hay
un test e2e que lo comprueba. Por debajo de 900px no hay iframe: la app se abre en
otra pestaña.

### Antes de embeber una app

El embed deja la aplicación a un clic de un recruiter. Hay que abrir la versión
publicada y comprobar que no arrastra datos reales de ningún empleador: nombres
de personas, clientes, costes o métricas de negocio. Si los arrastra, no se
embebe.

### Las miniaturas son generadas, nunca a mano

Cada app publicada tiene una captura en `public/thumbs/`, y de cada una se
escriben tres anchos: `<slug>.webp` a 1280x800 es la canónica, y `-800` y
`-480` existen para que una tarjeta de 370 puntos no se descargue la grande.
Las genera `npm run thumbs`, que se puede reejecutar entera o por filtro
(`npm run thumbs -- jano`). Nunca se retocan a mano: si una se ve mal, se
arregla la app o el `prepare` de su entrada en el script.

El script aborta la captura, en vez de guardar algo malo, en dos casos:

1. **Confidencialidad.** Lee el texto que de verdad cae dentro del recorte y lo
   pasa por `findConfidentialTerms`, la misma lista negra que valida los datos.
   Una app puede cambiar de maquetación y subir al recorte una línea que nombra
   a un empleador o a un cliente. Eso no puede entrar en silencio.
2. **Contenido.** Las apps que arrancan vacías llevan su propio `verify`. Sin
   miniatura antes que con una miniatura vacía sin enterarse.

`tests/thumbs.test.ts` comprueba que la lista de URLs del script cuadra con
`projects.ts` y que existen los tres anchos de cada tarjeta.

### Árbol

```
src/
├── app/            layout, las dos rutas, imagen de vista previa, globals.css
├── components/
│   ├── Portfolio.tsx      la página entera, en orden
│   ├── Nav, Dial, Wave    cabecera, dial y señal
│   ├── Projects           lista de apps y app abierta
│   ├── Capabilities       la frase y sus pruebas
│   ├── ProductMap, SkillDemo, TicDetector, SprintGame, TextField  lo que se toca en "cómo trabajo"
│   ├── Certificate, ContactForm
│   └── Contact
├── data/           contenido bilingüe validado con Zod
├── i18n/           textos de interfaz
└── lib/            lógica pura con tests: dial, tics, sprint, basic, view, date, form, metadata
scripts/            og, thumbs, serve (npm run preview)
```

## Convenciones de código

- Explícito antes que ingenioso. Sin abstracciones prematuras.
  Si algo se repite dos veces, se deja; a la tercera se extrae.
- Nada de `any`. Los tipos salen de `z.infer` de los esquemas Zod.
- Todos los archivos de `src/data/` se validan con `schema.parse()` en el momento
  de importarlos, para que un dato mal formado rompa el build y no la página.
- Client components solo donde hace falta estado. Reciben los textos ya en un
  idioma (`src/lib/view.ts`), para no descargar los del otro.
- Accesibilidad: contraste AA mínimo, foco visible, navegable con teclado,
  `prefers-reduced-motion` respetado en todas las animaciones.
- Sin librerías de animación pesadas. Transiciones CSS y `IntersectionObserver`.

## Diseño

Reglas que pidió Sam. Las que se pueden medir tienen test en `tests/e2e`.

Colores, letra, curvas, botones, campos, rayas y listas vienen del design system (`Side Projects/design-system`, reglas en su
`DESIGN.md`). `src/styles/system/` no se edita: el cambio se hace allá y se reinstala con su `install.mjs`. Hay test. Lo que
`globals.css` escribe va fuera de una capa y le gana al sistema.

Botones y filtros llevan la curva de los campos (`--r-control`). La cabecera es de vidrio (`--glass`) en `.nav__bar::before`,
nunca en `.nav`: ahí la foto que acompaña dejaría de bajar.

- **Fondo blanco, siempre.** Sin tema oscuro, aunque el sistema lo pida.
- **Un solo tono, 262.** Texto, fondos, sombras y acento cambian de luminosidad o
  croma, nunca de tono. Las sombras van teñidas.
- **Onest** para todo y **JetBrains Mono** para cifras y fechas, con cero cruzado. Las cifras grandes de los logros
  van en Onest: la monoespaciada abre un hueco en "4.600".
  Nada por debajo de peso 400.
- El acento es el azul marino del carnet (`--blue`). `--mid` es para lo secundario. Sam prefiere la calma: nada de
  colores estruendosos.
- En un portátil (1100 a 1680px) la letra va al 90 % y el margen crece con el ancho: Sam la revisó así en su pantalla de
  1512px. Todo lo que sea texto va en `rem` para que siga esa escala.
- Líneas finas (`--line`) para separar: la raya numerada que abre cada sección (`SectionMark.tsx`), las filas del carnet y
  las listas. Una línea separa, nunca decora.
- El nivel se nota en los detalles: algo que aparece al detenerse, un icono que se mueve, una flecha que avanza. Nada
  importante depende de pasar el ratón: en un teléfono se entiende igual.
- Nada de palabras con fondo de color en los titulares: Sam lo ve típico de IA y lo quitó. Las comillas cuelgan.
- El texto de un botón nunca se parte. La página nunca se desplaza de lado, desde 320px. Solo lo hace la pista de los logros.
- El anillo de foco no se quita nunca. Los estados se dicen con palabras.
- Degradados con curva. Lo que se solapa se funde como un grupo.
- `svh` para alturas. Animaciones por encima de 24 fps y `prefers-reduced-motion`.
- Fuera: etiquetas en mayúsculas sobre los títulos y palabras en cursiva en los
  titulares. La numeración vive solo en la raya de sección y en el reverso del carnet.

## Huecos pendientes

- `TODO: Sam debe rellenar` nunca se renderiza. Es un dato que falta.
- `[por definir]` ya no puede llegar a la página: un test rompe el build.
- Faltan: una foto con más resolución y revisar el inglés.

## Comandos

```bash
npm run dev            # desarrollo
npm run build          # export estático a ./out
npm run preview        # sirve ./out en http://localhost:4180
npm run test           # Vitest
npm run test:e2e       # Playwright (escritorio y móvil)
npm run thumbs         # regenera las miniaturas de las apps
npm run lint
npx tsc --noEmit       # chequeo de tipos
```

## Antes de decir que algo está terminado

1. `npx tsc --noEmit` pasa.
2. `npm run test` pasa.
3. `npm run build` genera `./out` sin errores.
4. Revisado a 375px de ancho.
5. Ninguna cifra inventada; los huecos llevan el marcador que toque.
6. Lighthouse en móvil sigue en 95 o más de Performance y 100 de Accessibility.

## Cómo trabajar conmigo

- Un milestone por vez. Termina, enseña el resultado y espera confirmación.
- Si una decisión tiene más de un camino razonable, plantéala con opciones
  y una recomendación antes de implementar.
- Commits pequeños en inglés, formato conventional commits.
