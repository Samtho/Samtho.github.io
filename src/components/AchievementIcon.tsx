import type { AchievementView } from "@/lib/view";

/** Trazos sobre una cuadricula de 24. El icono dice de que va el logro. */
const PATHS: Record<AchievementView["icon"], string> = {
  board: "M4 5h16v14H4zM7.5 8.5h3.5V12H7.5zM14 8.5h3M14 12h3M7.5 15.5H17",
  bus: "M5 16.5V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v9.5zM5 11.5h14M8 16.5v2M16 16.5v2M8.5 14h.01M15.5 14h.01",
  target: "M20 12a8 8 0 1 1-5-7.4M16 12a4 4 0 1 1-4-4M12 12l7-7M19 5V2.8M19 5h2.2",
  rise: "M4 19h16M6.5 15.5v-3M11 15.5V10M15.5 15.5V7M5.5 8 10 5l3 1.5L18.5 3",
  talk: "M4 5h11v8H9l-3 3v-3H4zM18 9h2v8h-2v3l-3-3h-4",
  teach: "M12 5 2.5 9.5 12 14l9.5-4.5zM6.5 11.5V16c1.6 1.4 3.4 2 5.5 2s3.9-.6 5.5-2v-4.5M21.5 9.5V15",
};

export function AchievementIcon({ icon }: { icon: AchievementView["icon"] }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[icon]} />
    </svg>
  );
}
