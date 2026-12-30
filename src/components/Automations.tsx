"use client";

/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { AutomationView } from "@/lib/view";
import { AutomationScene } from "./AutomationScene";

type Props = { items: AutomationView[]; dictionary: Dictionary["automation"] };

/** Tareas automatizadas: a un lado lo que se decidio, al otro un dibujo que lo muestra andando. */
export function Automations({ items, dictionary }: Props) {
  const [open, setOpen] = useState(items[0]?.id);
  const [paused, setPaused] = useState(false);

  return (
    <div className="auto" id="automations">
      <h3>{dictionary.title}</h3>
      <p className="auto__lead">{dictionary.lead}</p>
      <div className="demo__tabs" role="group" aria-label={dictionary.pick}>
        {items.map((item) => (
          <button key={item.id} type="button" className="chip" aria-pressed={item.id === open} onClick={() => setOpen(item.id)}>
            {item.tab}
          </button>
        ))}
      </div>
      {/* Las dos van en el HTML, aunque se vea una: igual que las habilidades. */}
      {items.map((item) => (
        <div key={item.id} className="auto__body" hidden={item.id !== open}>
          <div>
            <h4>{item.title}</h4>
            <dl>
              {item.steps.map((step) => (
                <div key={step.id}>
                  <dt>{step.title}</dt>
                  <dd>{step.description}</dd>
                </div>
              ))}
            </dl>
            <ul className="auto__tools" aria-label={dictionary.tools}>
              {item.tools.map((tool) => (
                <li key={tool.id}>
                  <img src={`/tools/${tool.id}.svg`} alt="" width={20} height={20} loading="lazy" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <div className="win" data-paused={paused}>
              <div className="win__bar">
                <span>{item.tab}</span>
                <button type="button" onClick={() => setPaused((value) => !value)}>
                  {paused ? dictionary.play : dictionary.pause}
                </button>
              </div>
              <AutomationScene id={item.id} labels={dictionary.scene} />
            </div>
            <figcaption>{dictionary.note}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
