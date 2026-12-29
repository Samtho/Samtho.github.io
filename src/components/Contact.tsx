"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { ContactForm } from "./ContactForm";
import { Wave } from "./Wave";

type Props = {
  email: string;
  linkedin: string;
  github: string;
  /** Solo llega cuando el PDF existe: nunca se ofrece un enlace roto. */
  cv?: string;
  formKey?: string;
  /** Sin formulario conectado no se ofrece: nadie escribe para nada. */
  showForm: boolean;
  dictionary: Dictionary["contact"];
};

type CopyState = "copy" | "copied" | "copyFailed";

export function Contact({ email, linkedin, github, cv, formKey, showForm, dictionary }: Props) {
  const [copy, setCopy] = useState<CopyState>("copy");
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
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

  // Los "Escribeme" de la cabecera y la portada traen aqui con el formulario abierto.
  useEffect(() => {
    if (!showForm) return;
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (target instanceof Element && target.closest('a[href="#contact-title"]')) {
        setOpen(true);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [showForm]);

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
        {/* Texto y no enlace: un mailto abre un programa de correo que casi nadie usa. */}
        <p className="contact__mail">{email}</p>
        <div className="contact__acts">
          {showForm ? (
            <button
              type="button"
              className="btn contact__toggle"
              aria-expanded={open}
              aria-controls="contact-form"
              onClick={() => setOpen(!open)}
            >
              {open ? dictionary.hide : dictionary.write}
            </button>
          ) : null}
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
        {showForm ? (
          <div id="contact-form" className="contact__form" data-open={open} inert={!open}>
            <div>
              <ContactForm formKey={formKey} dictionary={dictionary} />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
