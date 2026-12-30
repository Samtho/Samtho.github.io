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
      <fieldset className="choice words">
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

      {/* Las siete van en el HTML, aunque se vea una: asi las lee tambien quien no toca nada, como un buscador o una IA. */}
      <div aria-live="polite">
        {items.map((item) => (
          <div key={item.tag} className="proof" hidden={item.tag !== current.tag}>
            <p className="proof__said">{item.description}</p>
            {item.built.length > 0 ? (
              <div className="proof__built">
                <h3>{dictionary.builtWith}</h3>
                <ul>
                  {item.built.map((proof) => (
                    <li key={proof.id} style={{ viewTransitionName: `built-${proof.id}` }}>
                      <a href={`#${proof.id}`} data-plain={!proof.thumb}>
                        {proof.thumb ? (
                          <img
                            src={`/thumbs/${proof.thumb}-480.webp`}
                            width={480}
                            height={300}
                            loading="lazy"
                            alt=""
                          />
                        ) : null}
                        <span>
                          <strong>{proof.name}</strong>
                          <span>{proof.tagline}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="proof__lived" data-wide={item.built.length === 0}>
              <h3>{dictionary.livedAt}</h3>
              <ul>
                {item.lived.map((proof) => (
                  <li key={proof.id}>
                    <strong>{proof.title}</strong>
                    <span>{proof.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
