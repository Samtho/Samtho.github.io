/** Un valor que persigue a otro como si colgara de un muelle. */
export type Spring = { value: number; speed: number };

const STIFFNESS = 90;
const DAMPING = 15;

/** Avanza el muelle `seconds`. Devuelve uno nuevo, no toca el que recibe. */
export function follow(spring: Spring, target: number, seconds: number): Spring {
  // Una pestana que vuelve de segundo plano trae un salto enorme: se recorta.
  const step = Math.min(Math.max(seconds, 0), 1 / 30);
  const speed =
    spring.speed + ((target - spring.value) * STIFFNESS - spring.speed * DAMPING) * step;
  return { value: spring.value + speed * step, speed };
}

/** Si ya llego y casi no se mueve, no hace falta seguir pintando. */
export function settled(spring: Spring, target: number, tolerance: number): boolean {
  return Math.abs(target - spring.value) < tolerance && Math.abs(spring.speed) < tolerance * 10;
}

/** Cuanto se ha leido de la pagina, de 0 a 1. Una pagina que no se desplaza cuenta 0. */
export function readProgress(scroll: number, page: number, view: number): number {
  const range = page - view;
  if (range <= 0) return 0;
  return Math.min(1, Math.max(0, scroll / range));
}
