"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { MapView } from "@/lib/view";

type Props = {
  nodes: MapView[];
  dictionary: Dictionary["method"];
};

/** El oficio de un Product Manager como un recorrido que se puede tocar. */
export function ProductMap({ nodes, dictionary }: Props) {
  const [index, setIndex] = useState(0);
  const active = nodes[index];
  const cycle = nodes.filter((node) => node.ring === "cycle");
  if (!active) return null;

  return (
    <div className="map">
      <div className="map__side">
        <h3>{dictionary.mapTitle}</h3>
        <p className="map__lead">{dictionary.mapLead}</p>
        {/* Todas ocupan el mismo hueco: cambiar de parte no mueve la pagina. */}
        <div className="map__cards" aria-live="polite">
          {nodes.map((node, position) => (
            <div
              key={node.id}
              className="map__card"
              data-on={position === index}
              aria-hidden={position !== index}
            >
              <p className="map__name">{node.name}</p>
              <p className="map__question">{node.question}</p>
              <h4>{dictionary.topics}</h4>
              <ul>
                {node.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <h4>{dictionary.ai}</h4>
              <p>{node.ai}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => setIndex((index + 1) % nodes.length)}
        >
          {dictionary.next}
        </button>
      </div>

      <div className="map__plane" role="group" aria-label={dictionary.mapLabel}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {cycle.map((node, position) => {
            const next = cycle[(position + 1) % cycle.length] ?? node;
            return (
              <path
                key={node.id}
                data-on={active.ring === "core" || node.id === active.id}
                d={arc(node, next)}
              />
            );
          })}
        </svg>
        {nodes.map((node, position) => (
          <button
            key={node.id}
            type="button"
            className="node"
            data-ring={node.ring}
            aria-pressed={position === index}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => setIndex(position)}
          >
            {node.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Curva entre dos partes, empujada hacia fuera para que el recorrido sea redondo. */
function arc(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const bulge = 1.28;
  const x = 50 + ((from.x + to.x) / 2 - 50) * bulge;
  const y = 50 + ((from.y + to.y) / 2 - 50) * bulge;
  return `M${from.x} ${from.y}Q${x} ${y} ${to.x} ${to.y}`;
}
