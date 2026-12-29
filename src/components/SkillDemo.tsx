"use client";

import { useState } from "react";
import { demos } from "@/data/demos";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";

type Props = {
  locale: Locale;
  dictionary: Dictionary["system"];
};

/** De una peticion suelta o una reunion a algo que alguien puede ejecutar. */
export function SkillDemo({ locale, dictionary }: Props) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const demo = demos[index];
  if (!demo) return null;

  return (
    <div className="demo">
      <div className="demo__tabs">
        {demos.map((item, position) => (
          <button
            key={item.id}
            type="button"
            className="chip"
            aria-pressed={position === index}
            onClick={() => {
              setIndex(position);
              setDone(false);
            }}
          >
            {item.tab[locale]}
          </button>
        ))}
      </div>

      <div className="demo__body">
        <div className="demo__in">
          <h3>{dictionary.before}</h3>
          <div className="demo__talk">
            {demo.before.map((message) => (
              <p key={message.es}>{message[locale]}</p>
            ))}
          </div>
          <button type="button" className="btn" onClick={() => setDone(!done)}>
            {done ? dictionary.reset : dictionary.run}
          </button>
        </div>

        <div className="demo__out" aria-live="polite">
          <h3>{dictionary.after}</h3>
          <p className="demo__empty" hidden={done}>
            {dictionary.empty}
          </p>
          <div className="demo__paper" hidden={!done}>
            <p className="demo__title">{demo.resultTitle[locale]}</p>
            {demo.result.map((part) => (
              <div key={part.label.es}>
                <h4>{part.label[locale]}</h4>
                <ul>
                  {part.items.map((item) => (
                    <li key={item.es}>{item[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="demo__note">{dictionary.note}</p>
    </div>
  );
}
