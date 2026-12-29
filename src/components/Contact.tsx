"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { Wave } from "./Wave";

type Props = {
  email: string;
  linkedin: string;
  github: string;
  /** Solo llega cuando el PDF existe: nunca se ofrece un enlace roto. */
  cv?: string;
  dictionary: Dictionary["contact"];
};

type CopyState = "copy" | "copied" | "copyFailed";

export function Contact({ email, linkedin, github, cv, dictionary }: Props) {
  const [copy, setCopy] = useState<CopyState>("copy");
  const [near, setNear] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // El ruido se limpia al llegar aqui, igual que en el dial de la portada.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry?.isIntersecting ?? false),
      { threshold: 0.55 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("copied");
    } catch {
      setCopy("copyFailed");
    }
    window.setTimeout(() => setCopy("copy"), 2400);
  }

  return (
    <section id="contact" ref={sectionRef} className="wrap contact" aria-labelledby="contact-title">
      <div className="contact__card">
        <Wave clarity={near ? 1 : 0} pitch={5} />
        <h2 id="contact-title">{dictionary.title}</h2>
        <p>{dictionary.lead}</p>
        <a className="contact__mail" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="contact__acts">
          <a className="btn" href={`mailto:${email}`}>
            {dictionary.write}
          </a>
          <button type="button" className="btn alt contact__copy" onClick={copyEmail}>
            <span aria-live="polite">{dictionary[copy]}</span>
          </button>
          <a className="btn alt" href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn alt" href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {cv ? (
            <a className="btn alt" href={cv} download>
              {dictionary.cv}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
