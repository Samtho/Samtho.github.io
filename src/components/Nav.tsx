"use client";

import { useEffect, useRef } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { Companion } from "./Companion";
import { useSection } from "./useSection";

type Props = {
  locale: Locale;
  name: string;
  role: string;
  photo: string;
  dictionary: Dictionary;
};

const LINKS = ["about", "achievements", "apps", "method", "timeline"] as const;

export function Nav({ locale, name, role, photo, dictionary }: Props) {
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const section = useSection();
  const target = locale === "es" ? localePath.en : localePath.es;
  const { nav, contact } = dictionary;

  // La marca se desliza hasta el enlace de la seccion que se esta leyendo.
  useEffect(() => {
    const row = linksRef.current;
    if (!row) return;
    function place() {
      const link = row?.querySelector<HTMLElement>('[aria-current="true"]');
      row?.style.setProperty("--on", link?.offsetWidth ? "1" : "0");
      if (!row || !link?.offsetWidth) return;
      row.style.setProperty("--at", `${link.offsetLeft}px`);
      row.style.setProperty("--wide", `${link.offsetWidth}px`);
    }
    place();
    const resize = new ResizeObserver(place);
    resize.observe(row);
    return () => resize.disconnect();
  }, [section]);

  const links = LINKS.map((id) => (
    <a key={id} href={`#${id}`} aria-current={id === section ? "true" : undefined} onClick={() => menuRef.current?.hidePopover()}>
      {nav[id]}
    </a>
  ));

  return (
    <header className="nav">
      <Companion photo={photo} dictionary={dictionary.companion} />
      <div className="wrap nav__bar">
        <a className="nav__name" href="#overview">
          <strong>{name}</strong>{" "}
          <span>{role}</span>
        </a>
        <nav className="nav__links" ref={linksRef} aria-label={nav.label}>
          {links}
        </nav>
        <div className="nav__acts">
          <a
            className="nav__lang"
            href={target}
            hrefLang={locale === "es" ? "en" : "es"}
            aria-label={nav.languageLabel}
            onClick={(event) => {
              // Conserva la seccion en la que estabas al cambiar de idioma.
              event.currentTarget.href = `${target}${window.location.hash}`;
            }}
          >
            {nav.languageShort}
          </a>
          <a className="btn nav__write" href="#contact-title">
            {contact.write}
          </a>
          <button className="btn alt nav__menu" type="button" popoverTarget="menu">
            {nav.menu}
          </button>
        </div>
      </div>
      <div id="menu" popover="auto" ref={menuRef} className="menu">
        <nav aria-label={nav.menu}>{links}</nav>
      </div>
    </header>
  );
}
