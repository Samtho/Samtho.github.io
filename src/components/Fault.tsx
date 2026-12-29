"use client";

import { useState } from "react";
import { faultNodes, ROOTS, SYMPTOM } from "@/data/fault";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { nodeState } from "@/lib/fault";
import { fill } from "@/lib/text";

type Props = {
  locale: Locale;
  dictionary: Dictionary["method"];
};

/** Un sistema roto. Quien visita la pagina busca la causa, como en el trabajo. */
export function Fault({ locale, dictionary }: Props) {
  const [round, setRound] = useState(0);
  const [checked, setChecked] = useState<string[]>([]);
  const root = ROOTS[round % ROOTS.length] ?? ROOTS[0];
  const solved = checked.includes(root);
  const last = checked.at(-1);
  const [stepsBefore, stepsAfter] = dictionary.steps.split("{count}");

  function check(id: string) {
    if (solved) return;
    setChecked((current) => [...current.filter((item) => item !== id), id]);
  }

  function label(id: string): string {
    if (solved && id !== root) return id === SYMPTOM ? dictionary.back : dictionary.fine;
    if (!checked.includes(id)) return id === SYMPTOM ? dictionary.starved : dictionary.check;
    return dictionary[nodeState(id, root, faultNodes)];
  }

  function message(): string {
    const node = faultNodes.find((item) => item.id === last);
    if (!node) return dictionary.gameLead;
    const template = {
      fine: dictionary.sayFine,
      starved: dictionary.sayStarved,
      root: dictionary.sayRoot,
    }[nodeState(node.id, root, faultNodes)];
    return fill(template, { name: node.name[locale] });
  }

  return (
    <div className="fault">
      <div className="fault__top">
        <h3>{dictionary.gameTitle}</h3>
        <div className="fault__say">
          <p aria-live="polite">
            {message()}
            {solved ? (
              <>
                {" "}
                {stepsBefore}
                <span className="num">{checked.length}</span>
                {stepsAfter}
              </>
            ) : null}
          </p>
          {solved ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setRound(round + 1);
                setChecked([]);
              }}
            >
              {dictionary.again}
            </button>
          ) : null}
        </div>
      </div>

      <div className="fault__map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {faultNodes.flatMap((node) =>
            node.from.map((parentId) => {
              const parent = faultNodes.find((item) => item.id === parentId);
              if (!parent) return null;
              return (
                <path
                  key={`${parentId}-${node.id}`}
                  data-live={solved}
                  d={`M${parent.x} ${parent.y}L${node.x} ${node.y}`}
                />
              );
            }),
          )}
        </svg>
        {faultNodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className="node"
            data-state={
              checked.includes(node.id) ? nodeState(node.id, root, faultNodes) : "new"
            }
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => check(node.id)}
          >
            {node.name[locale]}
            <small>{label(node.id)}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
