"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { fill } from "@/lib/text";
import {
  cleanTics,
  findTics,
  pieces,
  REWRITE_AT,
  worstParagraph,
  type TicRule,
} from "@/lib/tics";
import { TextField } from "./TextField";
import { Wave } from "./Wave";

type Props = {
  rules: TicRule[];
  sample: string;
  dictionary: Dictionary["system"];
};

/**
 * Marca lo que suena a IA mientras se escribe y arregla lo que cabe en una
 * regla. Todo pasa en el navegador: el texto no sale de la pagina.
 */
export function TicDetector({ rules, sample, dictionary }: Props) {
  const words = dictionary.detector;
  const [text, setText] = useState(sample);
  /** El texto de antes de limpiar, mientras se pueda deshacer. */
  const [before, setBefore] = useState<string>();
  const fieldRef = useRef<HTMLTextAreaElement>(null);

  const hits = findTics(text, rules);
  const worst = worstParagraph(text, hits);
  const found = rules
    .map((rule) => ({ ...rule, count: hits.filter((hit) => hit.id === rule.id).length }))
    .filter((rule) => rule.count > 0);
  const empty = text.trim() === "";
  const cleaned = cleanTics(text, rules);
  const fixable = cleaned !== text;
  const isSample = text === sample || before === sample;

  const verdict = empty
    ? words.empty
    : worst === 0
      ? words.fine
      : worst < REWRITE_AT
        ? words.some
        : words.many;
  const count = hits.length === 1 ? words.countOne : fill(words.count, { n: hits.length });
  const note = empty
    ? ""
    : before !== undefined
      ? `${words.cleaned}${hits.length > 0 ? ` ${words.left}` : ""}`
      : hits.length === 0
        ? fill(words.none, { n: rules.length })
        : `${count}${fixable ? "" : `. ${words.nothing}`}`;

  function change(next: string, undo?: string) {
    setText(next);
    setBefore(undo);
  }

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
          {pieces(text, hits).map((piece, position) =>
            piece.id ? <mark key={position}>{piece.text}</mark> : piece.text,
          )}
        </TextField>
        <div className="acts">
          {before === undefined ? (
            <button
              type="button"
              className="btn"
              disabled={!fixable}
              onClick={() => change(cleaned, text)}
            >
              {words.clean}
            </button>
          ) : (
            <button type="button" className="btn" onClick={() => change(before)}>
              {words.undo}
            </button>
          )}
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
        <p className="demo__note">{words.privacy}</p>
      </div>

      <div className="demo__out">
        <div className="tic__signal">
          <Wave clarity={empty ? 1 : Math.max(0, 1 - worst / 6)} pitch={4} />
          <p className="tic__verdict" role="status">
            {verdict}
          </p>
          <p className="demo__note">{note}</p>
        </div>
        <ul className="tic__list">
          {found.map((rule) => (
            <li key={rule.id}>
              <strong>{rule.label}</strong>
              {rule.count > 1 ? <span className="num"> ×{rule.count}</span> : null}
              <span>{rule.tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
