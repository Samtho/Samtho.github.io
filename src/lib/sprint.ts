type Sized = { id: string; days: number; value: number; urgency: number; risk: number };

/** WSJF: lo que cuesta esperar entre lo que se tarda en hacerlo. */
export function score(item: Sized): number {
  return (item.value + item.urgency + item.risk) / item.days;
}

export function rank<Item extends Sized>(items: Item[]): Item[] {
  return [...items].sort((a, b) => score(b) - score(a));
}

/** Entra lo que mas puntua mientras quepa. Lo que no cabe se salta. */
export function plan(items: Sized[], capacity: number): string[] {
  let left = capacity;
  return rank(items).flatMap((item) => {
    if (item.days > left) return [];
    left -= item.days;
    return [item.id];
  });
}
