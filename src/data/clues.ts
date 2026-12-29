import { z } from "zod";
import { bilingualSchema } from "./schema";

/**
 * Pistas para la version basica de dos skills: expresiones regulares que
 * reconocen si un texto dice algo. No entienden nada, solo encuentran palabras.
 */
const checkSchema = z.object({
  id: z.string().min(1),
  label: bilingualSchema,
  /** Lo que hay que preguntar si el texto no lo dice. */
  ask: bilingualSchema,
  clue: bilingualSchema,
});

export const ticketChecks = z.array(checkSchema).parse([
  {
    id: "where",
    label: { es: "Dónde", en: "Where" },
    ask: { es: "¿En qué pantalla o dispositivo pasa?", en: "Which screen or device does it happen on?" },
    clue: {
      es: "pantallas?|páginas?|app|web|buscador|botón|móvil|celular|iphone|android|chrome|safari|formulario|correos?|menú|informes?|pagos?|carrito|excel|portal|panel",
      en: "screens?|pages?|app|website|search|button|mobile|phone|iphone|android|chrome|safari|form|emails?|menu|reports?|payments?|cart|excel|portal|dashboard",
    },
  },
  {
    id: "who",
    label: { es: "A quién le pasa", en: "Who it happens to" },
    ask: { es: "¿A quién le pasa? ¿A cuántas personas?", en: "Who does it happen to? How many people?" },
    clue: {
      es: "clientes?|usuari[oa]s?|soporte|equipos?|gente|todos|todas|nadie|personas|proveedores",
      en: "customers?|clients?|users?|support|teams?|people|everyone|nobody|suppliers",
    },
  },
  {
    id: "when",
    label: { es: "Desde cuándo", en: "Since when" },
    ask: { es: "¿Desde cuándo pasa? ¿Siempre o a veces?", en: "Since when? Always or sometimes?" },
    clue: {
      es: "desde [^.,;!?\\n]{2,30}|ayer|siempre|a veces|cada vez|todos los días|esta (?:mañana|semana)",
      en: "since [^.,;!?\\n]{2,30}|yesterday|always|sometimes|every time|every day|this (?:morning|week)",
    },
  },
  {
    id: "expected",
    label: { es: "Qué debería pasar", en: "What should happen" },
    ask: { es: "¿Qué debería pasar en su lugar?", en: "What should happen instead?" },
    clue: {
      es: "(?:debería|quiero|queremos|quisiera|necesito|necesitamos|me gustaría|tendría que|hace falta|para que) [^.,;!?\\n]{2,50}",
      en: "(?:should|i want|we want|i need|we need|i would like|so that) [^.,;!?\\n]{2,50}",
    },
  },
  {
    id: "example",
    label: { es: "Un ejemplo", en: "An example" },
    ask: { es: "¿Tienes un ejemplo o una captura?", en: "Do you have an example or a screenshot?" },
    clue: {
      es: "(?:por ejemplo|escribo|pulso|busco|hago clic|entro|dice|sale el error) [^.,;!?\\n]{2,50}|captura",
      en: "(?:for example|i type|i press|i search|i click|i open|it says) [^.,;!?\\n]{2,50}|screenshot",
    },
  },
  {
    id: "deadline",
    label: { es: "Fecha", en: "Date" },
    ask: { es: "¿Hay una fecha que no se mueve?", en: "Is there a date that will not move?" },
    clue: {
      es: "urgente|cuanto antes|(?:antes de|antes del|para el|para mañana|para hoy|hasta el)(?: [^.,;!?\\n]{2,30})?",
      en: "urgent|asap|(?:before|due|by) (?:the |next )?(?:monday|tuesday|wednesday|thursday|friday|tomorrow|today|end of|\\d)[^.,;!?\\n]{0,20}",
    },
  },
]);

export const greeting = bilingualSchema.parse({
  es: "(?:hola|buenas|buenos días|buenas tardes|oye|oigan|hey|equipo)(?: equipo| a todos| a todas)?[,.:!]*\\s+",
  en: "(?:hi|hello|hey|good morning|good afternoon|team)(?: team| all| everyone)?[,.:!]*\\s+",
});

/** Se prueban en este orden: gana la primera que coincide. */
export const meetingClues = z
  .object({ blocker: bilingualSchema, task: bilingualSchema, decision: bilingualSchema, open: bilingualSchema, date: bilingualSchema })
  .parse({
    blocker: {
      es: "bloquead[oa]s?|bloquea|depend(?:e|emos) de|hasta que|no pued(?:o|e|en)|no podemos|(?:me|nos) falta|falta|esperando|sin (?:eso|esto|acceso|permiso)",
      en: "blocked|blocks|blocker|depends? on|until|can['’]t|cannot|is missing|are missing|waiting (?:for|on)|without (?:that|this|access)",
    },
    task: {
      es: "yo|me encargo|me ocupo|voy a|lo (?:hago|reviso|envío|mando|pido|preparo|escribo|termino)|la (?:hago|reviso|envío|mando|pido|preparo|escribo|termino)|te (?:paso|mando|envío)|les (?:paso|mando|envío)|hay que|tenemos que|tienes que",
      en: "i will|i['’]ll|i can (?:do|take|send|write|review)|i am going to|i['’]m going to|let me|we need to|we have to|you need to|someone has to",
    },
    decision: {
      es: "decid(?:imos|ido)|acord(?:amos|ado)|quedamos|entonces|aprobad[oa]|vamos con|confirmad[oa]|de acuerdo|se (?:publica|lanza|cancela|pospone|aprueba)",
      en: "decided|agreed|so we|approved|go with|going with|confirmed|we (?:publish|launch|ship|cancel|postpone)",
    },
    open: { es: "hay que|tenemos que", en: "we need to|we have to|someone has to" },
    date: {
      es: "hoy|pasado mañana|(?<!(?:la|por la|esta) )mañana|(?:el |este |próximo )?(?:lunes|martes|miércoles|jueves|viernes|sábado|domingo)|esta semana|la próxima semana|(?:el )?\\d{1,2} de \\p{L}+",
      en: "today|tomorrow|(?:on |next |this )?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)|this week|next week",
    },
  });
