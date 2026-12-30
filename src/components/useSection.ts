import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/lib/sections";

/** La seccion que cruza una linea a media pantalla. */
export function useSection(): SectionId {
  const [section, setSection] = useState<SectionId>("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const id of SECTIONS) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return section;
}
