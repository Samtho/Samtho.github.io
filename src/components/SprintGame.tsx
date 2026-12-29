"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { plan, rank, score } from "@/lib/sprint";
import { fill } from "@/lib/text";
import type { RequestView } from "@/lib/view";

type Props = {
  requests: RequestView[];
  capacity: number;
  locale: string;
  dictionary: Dictionary["system"]["sprint"];
};

/** Cuantas peticiones propias caben sin que la lista se haga eterna. */
const OWN_LIMIT = 4;
const SCALES = ["work", "value", "urgency", "risk"] as const;

/** Diez dias y cinco peticiones: eliges tu y despues decide la skill. */
export function SprintGame({ requests: given, capacity, locale, dictionary }: Props) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [refused, setRefused] = useState<string>();
  const [compared, setCompared] = useState(false);
  const [own, setOwn] = useState<RequestView[]>([]);
  const requests = [...given, ...own];

  const used = requests
    .filter((item) => chosen.includes(item.id))
    .reduce((total, item) => total + item.days, 0);
  const left = capacity - used;
  const mine = plan(requests, capacity);
  const best = Math.max(...requests.map(score));
  const agreed = mine.filter((id) => chosen.includes(id)).length;
  const same = agreed === mine.length && chosen.length === mine.length;

  const spell = (days: number) =>
    days === 1 ? dictionary.dayOne : fill(dictionary.days, { n: days });

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    if (!name) return;
    const read = (scale: (typeof SCALES)[number]) => Number(data.get(scale));
    const item = { days: read("work"), value: read("value"), urgency: read("urgency"), risk: read("risk") };
    const cost = item.value + item.urgency + item.risk;
    setOwn([
      ...own,
      {
        ...item,
        id: `own-${own.length}`,
        name,
        voice: dictionary.mine,
        why: fill(dictionary.why, { cost, work: spell(item.days) }),
      },
    ]);
    form.closest("details")?.removeAttribute("open");
  }

  function toggle(item: RequestView) {
    if (chosen.includes(item.id)) {
      setChosen(chosen.filter((id) => id !== item.id));
      setRefused(undefined);
    } else if (item.days > left) {
      setRefused(item.id);
    } else {
      setChosen([...chosen, item.id]);
      setRefused(undefined);
    }
  }

  return (
    <div className="demo__body">
      <div className="demo__in">
        <h3>{fill(dictionary.title, { n: capacity })}</h3>
        <div className="days" aria-hidden="true">
          {Array.from({ length: capacity }, (_, day) => (
            <span key={day} data-on={day < used} />
          ))}
        </div>
        <p className="demo__note" role="status">
          {fill(refused ? dictionary.refused : dictionary.left, { n: left })}
        </p>
        <ul className="picks">
          {requests.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="pick"
                aria-pressed={chosen.includes(item.id)}
                data-refused={refused === item.id}
                onClick={() => toggle(item)}
              >
                <strong>{item.name}</strong>
                <span className="num">{spell(item.days)}</span>
                <span className="pick__voice">{item.voice}</span>
              </button>
            </li>
          ))}
        </ul>
        {own.length < OWN_LIMIT ? (
          <details className="own">
            <summary>
              {dictionary.add}
              <svg className="plus" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </summary>
            <form key={own.length} onSubmit={add}>
              <label className="own__name">
                {dictionary.name}
                <input name="name" required maxLength={60} autoComplete="off" />
              </label>
              {SCALES.map((scale) => (
                <Scale key={scale} name={scale} label={dictionary[scale]} max={scale === "work" ? capacity : 8} />
              ))}
              <button type="submit" className="btn alt">
                {dictionary.save}
              </button>
            </form>
          </details>
        ) : null}
        <button
          type="button"
          className="btn"
          disabled={chosen.length === 0}
          onClick={() => setCompared(true)}
        >
          {dictionary.compare}
        </button>
      </div>

      <div className="demo__out">
        <h3>{dictionary.after}</h3>
        {compared ? (
          <div className="demo__paper">
            <p className="demo__title" role="status">
              {same ? dictionary.same : fill(dictionary.agreed, { n: agreed, total: mine.length })}
            </p>
            <p className="demo__how">{dictionary.how}</p>
            <ol className="ranking">
              {rank(requests).map((item, position) => (
                <li
                  key={item.id}
                  data-in={mine.includes(item.id)}
                  style={{ "--at": position, "--score": score(item) / best } as CSSProperties}
                >
                  <strong>{item.name}</strong>
                  <span className="num">
                    {score(item).toLocaleString(locale, { maximumFractionDigits: 1 })}
                  </span>
                  <span className="ranking__bar" />
                  <span className="ranking__why">
                    <b>{mine.includes(item.id) ? dictionary.in : dictionary.out}</b> {item.why}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <p className="demo__empty">{dictionary.empty}</p>
        )}
      </div>
    </div>
  );
}

/** Una escala con su numero a la vista. Se reinicia con el formulario. */
function Scale({ name, label, max }: { name: string; label: string; max: number }) {
  const [value, setValue] = useState(3);
  return (
    <label>
      <span>
        {label} <span className="num">{value}</span>
      </span>
      <input
        type="range"
        name={name}
        min={1}
        max={max}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
    </label>
  );
}
