import type { FaultNode } from "@/data/schema";

/**
 * Estado de una pieza segun donde este la causa:
 *   root     recibe bien y entrega mal
 *   starved  no le llega lo que necesita, el problema viene de antes
 *   fine     recibe bien y entrega bien
 */
export type NodeState = "root" | "starved" | "fine";

export function nodeState(
  id: string,
  root: string,
  nodes: FaultNode[],
): NodeState {
  if (id === root) return "root";
  const node = nodes.find((item) => item.id === id);
  const starved = node?.from.some(
    (parent) => nodeState(parent, root, nodes) !== "fine",
  );
  return starved ? "starved" : "fine";
}
