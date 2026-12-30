/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
"use client";

import { Fragment, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { BadgeView } from "@/lib/view";
import { OutArrow } from "./Arrow";

type Props = { badge: BadgeView; dictionary: Dictionary["badge"] };

/** Oscila como algo que cuelga: cada vaiven, mas corto que el anterior. */
const SWING = [0, 5, -3.6, 2.4, -1.4, 0.7, 0].map((angle) => ({ rotate: `${angle}deg` }));

/** El carnet que cuelga de su cinta. Se da la vuelta al tocarlo o con el boton. */
export function Badge({ badge, dictionary }: Props) {
  const [flipped, setFlipped] = useState(false);
  const hangRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  function swing() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hangRef.current?.animate(SWING, { duration: 2600, easing: "ease-in-out" });
  }

  // La primera vez que entra en pantalla llega balanceandose.
  useEffect(() => {
    const node = hangRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        swing();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function flip() {
    setFlipped((value) => !value);
    swing();
  }

  function onCardClick(event: MouseEvent) {
    // Los enlaces van a su sitio, no giran el carnet.
    if (event.target instanceof Element && event.target.closest("a")) return;
    flip();
  }

  // Se inclina hacia el puntero y el brillo lo sigue. Va por CSS, sin repintar React.
  function tilt(x: number, y: number) {
    tiltRef.current?.style.setProperty("--x", x.toFixed(3));
    tiltRef.current?.style.setProperty("--y", y.toFixed(3));
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    tilt(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      ((event.clientY - box.top) / box.height) * 2 - 1,
    );
  }

  const strap = [0, 1].map((turn) => (
    <Fragment key={turn}>
      {badge.name} · <b>{badge.role}</b> ·{" "}
    </Fragment>
  ));

  return (
    <div className="badge">
      <div className="badge__hang" ref={hangRef}>
        {/* Una sola cinta alrededor del cuello: el texto baja por un lado y sube por el otro. */}
        <div className="badge__strap" aria-hidden="true">
          {["up", "down"].map((way) => (
            <div key={way} className="badge__cord" data-way={way}>
              {/* Dos mitades iguales: al llegar a la segunda, la vuelta no se nota. */}
              <div>
                <span>{strap}</span>
                <span>{strap}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="badge__clip" aria-hidden="true" />
        <div className="badge__stage" onPointerMove={onPointerMove} onPointerLeave={() => tilt(0, 0)}>
          <div className="badge__tilt" ref={tiltRef}>
          <div className="badge__card" data-flipped={flipped} onClick={onCardClick}>
            <div className="badge__face" inert={flipped}>
              <div className="badge__top">
                <span>{dictionary.front}</span>
                <span>{badge.initials}</span>
              </div>
              <div className="badge__body">
                <div className="badge__photo">
                  <img src={badge.photo} alt="" width={469} height={577} loading="lazy" />
                </div>
                <h3>{badge.name}</h3>
                <p>{badge.role}</p>
                <dl>
                  {badge.rows.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd className="num">{row.value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>LinkedIn</dt>
                    <dd className="num">
                      <a className="link" href={badge.linkedin.url} target="_blank" rel="noreferrer">
                        {badge.linkedin.handle}
                        <OutArrow />
                      </a>
                    </dd>
                  </div>
                </dl>
                <div className="badge__foot" aria-hidden="true">
                  <div>
                <svg
                  className="badge__bars"
                  viewBox={`0 0 ${badge.barcode.width} 20`}
                  // Un punto por modulo: mas estrecho o a medias, un lector no lo entiende.
                  width={badge.barcode.width}
                  preserveAspectRatio="none"
                  shapeRendering="crispEdges"
                >
                  {badge.barcode.bars.map((bar) => (
                    <rect key={bar.x} x={bar.x} width={bar.width} height="20" />
                  ))}
                </svg>
                    <span className="num">{badge.number}</span>
                  </div>
                  <span className="badge__seal">{badge.initials}</span>
                </div>
              </div>
            </div>
            <div className="badge__face badge__back" inert={!flipped}>
              <div className="badge__top">
                <span>{dictionary.back}</span>
                <span>{badge.initials}</span>
              </div>
              <div className="badge__body">
                <ol>
                  {badge.facts.map((fact, index) => (
                    <li key={fact}>
                      <span className="num" aria-hidden="true">
                        {index + 1}
                      </span>
                      {fact}
                    </li>
                  ))}
                </ol>
                <p className="badge__found">
                  {dictionary.found}{" "}
                  <a className="link" href="#contact-title">
                    {dictionary.write}
                  </a>
                </p>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <button type="button" className="btn alt badge__flip" onClick={flip}>
        {flipped ? dictionary.toFront : dictionary.toBack}
      </button>
    </div>
  );
}
