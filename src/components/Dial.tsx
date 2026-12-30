/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { centerOf, tune, type Segment } from "@/lib/dial";
import type { Station } from "@/lib/view";
import { Arrow } from "./Arrow";
import { Wave } from "./Wave";

type Props = {
  stations: Station[];
  segments: Segment[];
  dictionary: Dictionary["dial"];
};

/** Lo que tarda el dial en recorrer la trayectoria al abrir la pagina. */
const SWEEP_MS = 3200;

/** Medio ancho del mando: en los extremos, su centro no llega al borde. */
const THUMB = 8;

/** Anios que se rotulan bajo el dial. */
const YEARS = [2014, 2017, 2020, 2023, 2026];

/**
 * El dial recorre la trayectoria como quien busca una emisora: entre dos
 * etapas hay ruido y dentro de cada una la senal se oye limpia.
 */
export function Dial({ stations, segments, dictionary }: Props) {
  const min = segments[0]?.from ?? 0;
  const max = segments.at(-1)?.to ?? 0;
  const [month, setMonth] = useState(max);
  const [peek, setPeek] = useState<number | null>(null);
  const sweepRef = useRef(0);

  const { index, clarity } = tune(month, segments);
  const active = stations[index];
  // Varias etapas seguidas en la misma empresa comparten logo, que asi no parpadea.
  const logos = [
    ...new Map(
      stations.flatMap(({ logo }) => (logo ? [[logo.src, logo] as const] : [])),
    ).values(),
  ];
  const place = (value: number) => (value - min) / (max - min);

  // Un unico recorrido de entrada. Cualquier gesto sobre el dial lo corta.
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || window.location.hash || window.scrollY > 200) return;

    let start = 0;
    function step(stamp: number) {
      start ||= stamp;
      const progress = Math.min(1, (stamp - start) / SWEEP_MS);
      const eased =
        progress < 0.5 ? 2 * progress ** 2 : 1 - (2 - 2 * progress) ** 2 / 2;
      // Meses enteros: React solo repinta cuando el dial avanza de verdad.
      setMonth(Math.round(min + (max - min) * eased));
      if (progress < 1) sweepRef.current = requestAnimationFrame(step);
    }
    sweepRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(sweepRef.current);
  }, [min, max]);

  function goTo(value: number) {
    cancelAnimationFrame(sweepRef.current);
    setMonth(value);
  }

  // Con el raton encima se ve que etapa hay ahi, sin mover el dial.
  function onPointerMove(event: PointerEvent<HTMLInputElement>) {
    if (event.pointerType !== "mouse" || event.buttons > 0) return setPeek(null);
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left - THUMB) / (box.width - THUMB * 2);
    const near = tune(min + Math.min(1, Math.max(0, share)) * (max - min), segments).index;
    setPeek(near === index ? null : near);
  }

  const peeked = peek === null ? undefined : segments[peek];
  const hinted = peek === null ? undefined : stations[peek];
  const years: number[] = [];
  for (let year = Math.ceil(min / 12); year * 12 <= max; year += 1) years.push(year);

  return (
    <section className="dial" aria-labelledby="dial-title">
      <div className="dial__signal">
        <Wave
          clarity={clarity}
          pitch={2.4 + index * 0.75}
          gap={active?.logo ? active.logo.width / 2 + 6 : 0}
        />
        {/* Sin texto alternativo: el nombre de la empresa se lee justo debajo. */}
        {logos.map((logo) => (
          <img
            key={logo.src}
            {...logo}
            alt=""
            className="dial__logo"
            style={{ "--w": `${logo.width}px` } as CSSProperties}
            data-on={logo.src === active?.logo?.src}
          />
        ))}
      </div>

      {/* Se apilan en el mismo sitio, asi que el orden solo lo nota quien lee el HTML: lo mas reciente primero. */}
      <div className="dial__stations">
        {stations.map((station, position) => (
          <div
            key={station.id}
            className="dial__station"
            data-on={position === index}
            aria-hidden={position !== index}
          >
            <div>
              <p className="num dial__range">{station.range}</p>
              <p className="dial__role">{station.role}</p>
              <p className="dial__org">{station.org}</p>
            </div>
            <div className="dial__sum">
              {station.summary ? <p>{station.summary}</p> : null}
              {station.studies.length > 0 ? (
                <p className="dial__study">
                  {dictionary.parallel}: <strong>{station.studies.join(", ")}</strong>
                </p>
              ) : null}
            </div>
          </div>
        )).reverse()}
      </div>

      <div className="dial__control">
        <h2 id="dial-title" className="dial__title">
          {dictionary.title}
        </h2>
        <div className="dial__steps">
          <button
            type="button"
            className="round"
            aria-label={dictionary.previous}
            disabled={index === 0}
            onClick={() => goTo(centerOf(index - 1, segments))}
          >
            <Arrow back />
          </button>
          <button
            type="button"
            className="round"
            aria-label={dictionary.next}
            disabled={index === segments.length - 1}
            onClick={() => goTo(centerOf(index + 1, segments))}
          >
            <Arrow />
          </button>
        </div>
        <div className="dial__track">
          <div className="dial__segments" aria-hidden="true">
            {segments.map((segment, position) => (
              <span
                key={segment.id}
                data-on={position === index}
                data-near={position === peek}
                style={{ flexGrow: segment.to - segment.from + 1 }}
              />
            ))}
          </div>
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={month}
            aria-label={dictionary.label}
            aria-valuetext={
              active ? `${active.role}, ${active.org}, ${active.range}` : undefined
            }
            onPointerDown={() => {
              cancelAnimationFrame(sweepRef.current);
              setPeek(null);
            }}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setPeek(null)}
            onChange={(event) => goTo(Number(event.target.value))}
          />
          <div className="dial__years num" aria-hidden="true">
            {years.map((year) => (
                <span
                  key={year}
                  style={{ "--at": place(year * 12) } as CSSProperties}
                >
                  {YEARS.includes(year) ? year : null}
                </span>
            ))}
          </div>
          {peeked && hinted ? (
            <p
              className="peek dial__peek"
              aria-hidden="true"
              style={{ "--at": place((peeked.from + peeked.to) / 2) } as CSSProperties}
            >
              <strong>{hinted.org}</strong> <span className="num">{hinted.range}</span>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
