import { z } from "zod";
import { faultNodeSchema, type FaultNode } from "./schema";

/**
 * El sistema de ejemplo donde se busca la causa. Es un plano inventado: no
 * representa ninguna instalacion real. La logica vive en src/lib/fault.ts.
 */
export const faultNodes: FaultNode[] = z.array(faultNodeSchema).parse([
  { id: "antenna", name: { es: "Antena", en: "Antenna" }, x: 15, y: 20, from: [] },
  { id: "power", name: { es: "Energía", en: "Power" }, x: 15, y: 80, from: [] },
  { id: "link", name: { es: "Enlace", en: "Link" }, x: 41, y: 50, from: ["antenna", "power"] },
  { id: "server", name: { es: "Servidor", en: "Server" }, x: 66, y: 82, from: ["link"] },
  { id: "router", name: { es: "Router", en: "Router" }, x: 62, y: 20, from: ["link"] },
  { id: "screen", name: { es: "Pantalla", en: "Screen" }, x: 84, y: 50, from: ["router"] },
]);

/** Donde se ve el problema. Nunca es la causa. */
export const SYMPTOM = "screen";

/** Orden en que se rompe el sistema: la primera vez, el router. */
export const ROOTS = ["router", "power", "link", "antenna"] as const;
