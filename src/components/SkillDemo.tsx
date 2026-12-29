"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { readMeeting, readTicket, type Outcome } from "@/lib/basic";
import { announceSkill, type Skill } from "@/lib/skill";
import type { TicRule } from "@/lib/tics";
import type { ClueViews, DemoView, RequestView } from "@/lib/view";
import { SprintGame } from "./SprintGame";
import { TextField } from "./TextField";
import { TicDetector } from "./TicDetector";

type Props = {
  tics: { rules: TicRule[]; sample: string };
  requests: RequestView[];
  capacity: number;
  demos: DemoView[];
  clues: ClueViews;
  locale: string;
  dictionary: Dictionary["system"];
};

/** Cuatro skills para probar, con el ejemplo o con material de quien visita. */
export function SkillDemo({ tics, requests, capacity, demos, clues, locale, dictionary }: Props) {
  const [open, setOpen] = useState<Skill>("detector");
  const demo = demos.find((item) => item.id === open);
  const tabs: Array<{ id: Skill; tab: string }> = [
    { id: "detector", tab: dictionary.detector.tab },
    { id: "sprint", tab: dictionary.sprint.tab },
    ...demos,
  ];

  return (
    <div className="demo">
      <div className="demo__tabs">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            className="chip"
            aria-pressed={item.id === open}
            onClick={() => {
              setOpen(item.id);
              announceSkill(item.id);
            }}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {open === "detector" ? <TicDetector {...tics} dictionary={dictionary} /> : null}
      {open === "sprint" ? (
        <SprintGame
          requests={requests}
          capacity={capacity}
          locale={locale}
          dictionary={dictionary.sprint}
        />
      ) : null}
      {demo ? <Rewrite key={demo.id} demo={demo} clues={clues} dictionary={dictionary} /> : null}
    </div>
  );
}

type RewriteProps = { demo: DemoView; clues: ClueViews; dictionary: Dictionary["system"] };

/**
 * De una peticion suelta o una reunion a algo que alguien puede ejecutar. El
 * ejemplo trae el resultado de la skill completa; un texto propio pasa por una
 * version basica hecha con reglas y la pagina lo dice.
 */
function Rewrite({ demo, clues, dictionary }: RewriteProps) {
  const sample = demo.before.join("\n");
  const [text, setText] = useState(sample);
  const [done, setDone] = useState(false);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const words = demo.id === "meeting" ? dictionary.meeting : dictionary.ticket;
  const isSample = text === sample;

  function change(next: string) {
    setText(next);
    setDone(false);
  }

  function outcome(): Outcome {
    if (isSample) return demo;
    return demo.id === "meeting"
      ? readMeeting(text, clues.meeting, dictionary.meeting)
      : readTicket(text, clues.checks, clues.greeting, dictionary.ticket);
  }
  const shown = done ? outcome() : undefined;

  return (
    <div className="demo__body">
      <div className="demo__in">
        <TextField
          ref={fieldRef}
          id="skill-text"
          label={words.label}
          value={text}
          placeholder={words.placeholder}
          onChange={change}
        >
          {text}
        </TextField>
        <div className="acts">
          <button
            type="button"
            className="btn"
            disabled={done || text.trim() === ""}
            onClick={() => setDone(true)}
          >
            {dictionary.run}
          </button>
          <button
            type="button"
            className="btn alt"
            onClick={() => {
              change(isSample ? "" : sample);
              if (isSample) fieldRef.current?.focus();
            }}
          >
            {isSample ? dictionary.mine : dictionary.sample}
          </button>
        </div>
        {isSample ? null : <p className="demo__note">{dictionary.basic}</p>}
      </div>

      <div className="demo__out" aria-live="polite">
        <h3>{dictionary.after}</h3>
        {shown ? (
          <div className="demo__paper">
            <p className="demo__title">{shown.resultTitle}</p>
            {shown.result.map((part) => (
              <div key={part.label}>
                <h4>{part.label}</h4>
                <ul>
                  {part.items.map((item, position) => (
                    <li key={position}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p className="demo__empty">{dictionary.empty}</p>
        )}
      </div>
    </div>
  );
}
