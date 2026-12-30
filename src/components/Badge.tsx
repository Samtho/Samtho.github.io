/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { BadgeView } from "@/lib/view";

type Props = { badge: BadgeView; dictionary: Dictionary["badge"] };

/** Oscila como algo que cuelga: cada vaiven, mas corto que el anterior. */
const SWING = [0, 5, -3.6, 2.4, -1.4, 0.7, 0].map((angle) => ({ rotate: `${angle}deg` }));

/** El carnet que cuelga de su cinta. Se da la vuelta al tocarlo o con el boton. */
export function Badge({ badge, dictionary }: Props) {
  const [flipped, setFlipped] = useState(false);
  const hangRef = useRef<HTMLDivElement>(null);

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
    // El enlace del reverso va a su sitio, no gira el carnet.
    if (event.target instanceof Element && event.target.closest("a")) return;
    flip();
  }

  const strap = `${badge.name} · ${badge.role} · `.repeat(2);

  return (
    <div className="badge">
      <div className="badge__hang" ref={hangRef}>
        {/* Dos mitades iguales: al llegar a la segunda, la vuelta no se nota. */}
        <div className="badge__strap" aria-hidden="true">
          <div>
            <span>{strap}</span>
            <span>{strap}</span>
          </div>
        </div>
        <div className="badge__clip" aria-hidden="true" />
        <div className="badge__stage">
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
                </dl>
                <svg
                  className="badge__bars"
                  viewBox={`0 0 ${badge.barcode.width} 20`}
                  preserveAspectRatio="none"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  {badge.barcode.bars.map((bar) => (
                    <rect key={bar.x} x={bar.x} width={bar.width} height="20" />
                  ))}
                </svg>
              </div>
            </div>
            <div className="badge__face badge__back" inert={!flipped}>
              <div className="badge__top">
                <span>{dictionary.back}</span>
                <span>{badge.initials}</span>
              </div>
              <div className="badge__body">
                <ul>
                  {badge.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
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
      <button type="button" className="btn alt badge__flip" onClick={flip}>
        {flipped ? dictionary.toFront : dictionary.toBack}
      </button>
    </div>
  );
}
