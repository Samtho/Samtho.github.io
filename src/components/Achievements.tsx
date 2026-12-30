"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { fill } from "@/lib/text";
import type { AchievementView } from "@/lib/view";
import { AchievementIcon } from "./AchievementIcon";
import { Arrow, OutArrow } from "./Arrow";

type Props = {
  items: AchievementView[];
  dictionary: Dictionary["achievements"];
  mark: ReactNode;
};

/** Menos de esto es un clic con el pulso temblando, no un arrastre. */
const DRAG = 6;

/**
 * Tarjetas que se recorren de lado, sin secuestrar el scroll de la pagina: con
 * los botones, arrastrando, con el dedo o tocando la que se quiere ver.
 */
export function Achievements({ items, dictionary, mark }: Props) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const last = items.length - 1;

  // La barra sigue al dedo sin pasar por React; la tarjeta activa si es estado.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    function read() {
      if (!track) return;
      const room = track.scrollWidth - track.clientWidth;
      const share = room > 0 ? Math.min(1, Math.max(0, track.scrollLeft / room)) : 0;
      track.parentElement?.style.setProperty("--share", share.toFixed(4));
      setIndex(Math.round(share * last));
    }
    read();
    track.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      track.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [last]);

  function show(position: number) {
    const track = trackRef.current;
    if (!track) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: ((track.scrollWidth - track.clientWidth) * position) / last,
      behavior: calm ? "auto" : "smooth",
    });
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    // El dedo y el trackpad ya desplazan solos: esto es para el raton.
    drag.current = null;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || event.buttons !== 1) return;
    const distance = event.clientX - start.x;
    if (!start.moved && Math.abs(distance) < DRAG) return;
    if (!start.moved) {
      start.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = start.left - distance;
  }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const moved = drag.current?.moved;
    drag.current = null;
    // detail es 0 cuando el clic viene del teclado.
    if (moved && event.detail > 0) {
      // Soltar encima de un enlace despues de arrastrar no lo abre.
      event.preventDefault();
      return;
    }
    if (!(event.target instanceof Element) || event.target.closest("a")) return;
    const card = event.target.closest<HTMLElement>("[data-card]");
    if (card) show(Number(card.dataset.card));
  }

  return (
    <section id="achievements" className="wrap block" aria-labelledby="achievements-title">
      {mark}
      <div className="deck">
        <div className="deck__head">
          <h2 id="achievements-title">{dictionary.title}</h2>
          <div className="deck__nav">
            <p className="num" aria-live="polite">
              {fill(dictionary.position, { value: index + 1, total: items.length })}
            </p>
            <span className="deck__bar" aria-hidden="true" />
            <button type="button" className="round" aria-label={dictionary.previous} disabled={index === 0} onClick={() => show(index - 1)}>
              <Arrow back />
            </button>
            <button type="button" className="round" aria-label={dictionary.next} disabled={index === last} onClick={() => show(index + 1)}>
              <Arrow />
            </button>
          </div>
        </div>
        <div
          className="deck__track"
          ref={trackRef}
          role="group"
          aria-label={dictionary.list}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onClick={onClick}
          onDragStart={(event) => event.preventDefault()}
        >
          <ul>
            {items.map((item, position) => (
              <li key={item.id} id={item.id} className="deck__card" data-card={position} data-on={position === index}>
                <span className="deck__icon">
                  <AchievementIcon icon={item.icon} />
                </span>
                <div className="deck__text">
                  <h3>{item.title}</h3>
                  <p className="deck__place">{item.place}</p>
                  <p>{item.how}</p>
                  {item.proof ? (
                    <a className="link" href={item.proof.url} target="_blank" rel="noreferrer">
                      {item.proof.label}
                      <OutArrow />
                    </a>
                  ) : null}
                </div>
                <p className="deck__figure">
                  {item.figure}
                  {item.unit ? <span>{item.unit}</span> : null}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
