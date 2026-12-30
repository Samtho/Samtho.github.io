"use client";

/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Evidence } from "@/lib/view";

type Props = {
  items: Evidence[];
  dictionary: Dictionary["capabilities"];
  mark: ReactNode;
};

/** Una frase con una palabra que se cambia. Debajo, las pruebas de esa palabra. */
export function Capabilities({ items, dictionary, mark }: Props) {
  const [tag, setTag] = useState(items[0]?.tag);
  const current = items.find((item) => item.tag === tag) ?? items[0];
  if (!current) return null;

  function choose(next: Evidence["tag"]) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) {
      setTag(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setTag(next)));
  }

  return (
    <section id="capabilities" className="wrap block" aria-labelledby="cap-title">
      {mark}
      <h2 id="cap-title" className="phrase">
        {dictionary.before} <span className="phrase__word">{current.label}</span>
      </h2>
      <fieldset className="words">
        <legend>{dictionary.legend}</legend>
        {items.map((item) => (
          <label key={item.tag}>
            <input
              type="radio"
              name="capability"
              value={item.tag}
              checked={item.tag === current.tag}
              onChange={() => choose(item.tag)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="proof" aria-live="polite">
        <p className="proof__said">{current.description}</p>
        {current.built.length > 0 ? (
          <div className="proof__built">
            <h3>{dictionary.builtWith}</h3>
            <ul>
              {current.built.map((item) => (
                <li key={item.id} style={{ viewTransitionName: `built-${item.id}` }}>
                  <a href={`#${item.id}`} data-plain={!item.thumb}>
                    {item.thumb ? (
                      <img
                        src={`/thumbs/${item.thumb}-480.webp`}
                        width={480}
                        height={300}
                        loading="lazy"
                        alt=""
                      />
                    ) : null}
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.tagline}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="proof__lived" data-wide={current.built.length === 0}>
          <h3>{dictionary.livedAt}</h3>
          <ul>
            {current.lived.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
