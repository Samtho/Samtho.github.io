"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { splitFigures } from "@/lib/text";
import type { AchievementView } from "@/lib/view";

type Props = {
  items: AchievementView[];
  dictionary: Dictionary["achievements"];
};

/** Las cifras a la vista. Al tocar una se lee como se consiguio, con sus datos. */
export function Achievements({ items, dictionary }: Props) {
  const [index, setIndex] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);

  function onKeyDown(event: KeyboardEvent) {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (index + move + items.length) % items.length;
    setIndex(next);
    tabsRef.current?.querySelectorAll<HTMLElement>("button")[next]?.focus();
  }

  return (
    <section id="achievements" className="wrap block" aria-labelledby="achievements-title">
      <div className="head">
        <h2 id="achievements-title">{dictionary.title}</h2>
        <p>{dictionary.lead}</p>
      </div>
      <div className="wins">
        <div className="wins__tabs" role="tablist" aria-label={dictionary.list} ref={tabsRef} onKeyDown={onKeyDown}>
          {items.map((item, position) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={position === index}
              aria-controls={item.id}
              tabIndex={position === index ? 0 : -1}
              onClick={() => setIndex(position)}
            >
              <strong className="num">{item.figure}</strong>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        {/* Todas ocupan el mismo hueco: cambiar de cifra no mueve la pagina. */}
        <div className="wins__cards">
          {items.map((item, position) => (
            <div
              key={item.id}
              id={item.id}
              className="win-card"
              role="tabpanel"
              aria-labelledby={`tab-${item.id}`}
              aria-hidden={position !== index}
              data-on={position === index}
            >
              <div>
                <h3>
                  {splitFigures(item.result).map((part, at) =>
                    part.figure ? (
                      <strong key={at} className="num">{part.text}</strong>
                    ) : (
                      part.text
                    ),
                  )}
                </h3>
                <p>{item.how}</p>
                {item.proof ? (
                  <a className="link" href={item.proof.url} target="_blank" rel="noreferrer">
                    {item.proof.label}
                  </a>
                ) : null}
              </div>
              <Visual visual={item.visual} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visual({ visual }: { visual: AchievementView["visual"] }) {
  if (visual.kind === "bars") {
    return (
      <figure className="viz">
        <figcaption>{visual.caption}</figcaption>
        <ul className="viz__bars">
          {visual.rows.map((row, at) => (
            <li key={row.label} data-on={row.main} style={{ "--share": row.share, "--at": at } as CSSProperties}>
              <span>{row.label}</span>
              <span className="num">{row.shown}</span>
              <span className="viz__bar" />
            </li>
          ))}
        </ul>
      </figure>
    );
  }
  if (visual.kind === "pairs") {
    return (
      <figure className="viz">
        <figcaption>{visual.caption}</figcaption>
        <dl className="viz__pairs">
          {visual.rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
      </figure>
    );
  }
  const spots = Array.from({ length: visual.count }, (_, at) => at);
  if (visual.kind === "dots") {
    return (
      <figure className="viz">
        <figcaption>{visual.caption}</figcaption>
        <div className="viz__dots" aria-hidden="true">
          {spots.map((at) => (
            <span key={at} style={{ "--at": at } as CSSProperties} />
          ))}
        </div>
      </figure>
    );
  }
  return (
    <figure className="viz">
      <figcaption>{visual.caption}</figcaption>
      <svg className="viz__merge" viewBox="0 0 320 180" aria-hidden="true">
        {spots.map((at) => {
          const y = 10 + (at * 160) / (visual.count - 1);
          return (
            <g key={at}>
              <path d={`M10 ${y}C150 ${y} 150 90 292 90`} />
              <circle cx="10" cy={y} r="6" />
            </g>
          );
        })}
        <circle className="viz__hub" cx="296" cy="90" r="18" />
      </svg>
    </figure>
  );
}
