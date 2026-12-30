"use client";

import { useRef } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { Companion } from "./Companion";

type Props = {
  locale: Locale;
  name: string;
  photo: string;
  dictionary: Dictionary;
};

const LINKS = ["about", "achievements", "apps", "method", "timeline"] as const;

export function Nav({ locale, name, photo, dictionary }: Props) {
  const menuRef = useRef<HTMLDivElement>(null);
  const target = locale === "es" ? localePath.en : localePath.es;
  const { nav, contact } = dictionary;

  const links = LINKS.map((id) => (
    <a key={id} href={`#${id}`} onClick={() => menuRef.current?.hidePopover()}>
      {nav[id]}
    </a>
  ));

  return (
    <header className="nav">
      <Companion photo={photo} dictionary={dictionary.companion} />
      <div className="wrap nav__bar">
        <a className="nav__name" href="#overview">
          {name}
        </a>
        <nav className="nav__links" aria-label={nav.label}>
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
