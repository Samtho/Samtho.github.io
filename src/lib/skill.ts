/** Las skills que se pueden probar en la pagina. */
export type Skill = "detector" | "sprint" | "ticket" | "meeting";

const CHANGE = "skill-change";

/** Avisa de cual se abrio, para que la foto cambie su consejo. */
export function announceSkill(skill: Skill): void {
  window.dispatchEvent(new CustomEvent<Skill>(CHANGE, { detail: skill }));
}

export function onSkill(listen: (skill: Skill) => void): () => void {
  const handle = (event: Event) => listen((event as CustomEvent<Skill>).detail);
  window.addEventListener(CHANGE, handle);
  return () => window.removeEventListener(CHANGE, handle);
}
