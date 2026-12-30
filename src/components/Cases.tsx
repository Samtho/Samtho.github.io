"use client";

/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { useState, type CSSProperties, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/i18n/getDictionary";
import type { CaseView } from "@/lib/view";
import { OutArrow } from "./Arrow";
import { CaseIcon, CaseScene } from "./CaseScene";

type Props = { items: CaseView[]; dictionary: Dictionary["cases"] };

/**
 * Los casos, uno abierto y los demas plegados a su lado. Todos van en el HTML:
 * lo plegado tambien lo lee un buscador o una IA.
 */
export function Cases({ items, dictionary }: Props) {
  const [open, setOpen] = useState(items[0]?.id);
  const [paused, setPaused] = useState(false);

  /** Apilados, al plegarse el de arriba todo sube: se compensa para que lo tocado no se mueva del sitio. */
  function choose(event: MouseEvent<HTMLButtonElement>, id: CaseView["id"]) {
    const button = event.currentTarget;
    const stacked = getComputedStyle(button).position === "static";
    const before = button.getBoundingClientRect().top;
    flushSync(() => setOpen(id));
    if (stacked) window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: "instant" });
  }

  return (
    <div className="cases" id="cases">
      <h3>{dictionary.title}</h3>
      <ul className="cases__row" style={{ "--count": items.length } as CSSProperties}>
        {items.map((item) => (
          <li key={item.id} className="case" data-open={item.id === open}>
            <h4>
              <button type="button" aria-expanded={item.id === open} aria-disabled={item.id === open} aria-controls={`case-${item.id}`} onClick={(event) => choose(event, item.id)}>
                <CaseIcon id={item.id} />
                <span>{item.name}</span>
              </button>
            </h4>
            <div id={`case-${item.id}`} className="case__body" hidden={item.id !== open}>
              <div className="case__text">
                <p>{item.problem}</p>
                <p>{item.work}</p>
                <p className="case__result">
                  <strong>{item.result.value}</strong>
                  <span>{item.result.label}</span>
                </p>
                {item.link ? (
                  <a className="link" href={item.link.url} target="_blank" rel="noreferrer">
                    {item.link.label}
                    <OutArrow />
                  </a>
                ) : null}
                {item.tools.length > 0 ? (
                  <ul className="case__tools" aria-label={dictionary.tools}>
                    {item.tools.map((tool) => (
                      <li key={tool.id}>
                        <img src={`/tools/${tool.id}.svg`} alt="" width={18} height={18} loading="lazy" />
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="case__scene" data-paused={paused}>
                <CaseScene id={item.id} labels={dictionary.scene} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="cases__note">
        {dictionary.note}
        <button type="button" onClick={() => setPaused((value) => !value)}>
          {paused ? dictionary.play : dictionary.pause}
        </button>
      </p>
    </div>
  );
}
