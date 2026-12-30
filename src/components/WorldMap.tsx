"use client";

import { useState, type CSSProperties } from "react";
import type { WorldView } from "@/lib/view";

type Props = WorldView & { label: string };

/**
 * Los paises con cuya gente ha trabajado Sam. El mapa es para los ojos; lo que
 * dice esta tambien en la lista, que funciona con teclado y con el dedo.
 * La tierra es un archivo aparte (public/map/land.svg): aqui solo van los marcados.
 */
export function WorldMap({ width, height, countries, label }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const shown = countries.find((country) => country.id === active);

  // En pantallas tactiles manda el toque: salir con el dedo no apaga el pais.
  const point = (id: string) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") setActive(id);
    },
    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") setActive(null);
    },
    onClick: () => setActive(id),
  });

  return (
    <div className="world">
      <div className="world__plane" aria-hidden="true">
        <svg viewBox={`0 0 ${width} ${height}`}>
          {/* Primero las zonas de alcance: Italia mide pocos puntos y sola no se acierta. */}
          {countries.map((country) => (
            <circle key={country.id} cx={country.x} cy={country.y} r={20} {...point(country.id)} />
          ))}
          {countries.map((country, index) => (
            <path
              key={country.id}
              d={country.d}
              data-country={country.id}
              data-on={country.id === active}
              style={{ "--i": index } as CSSProperties}
              {...point(country.id)}
            />
          ))}
        </svg>
        {shown ? (
          <p
            key={shown.id}
            className="peek world__peek"
            style={{ "--x": shown.x / width, "--y": shown.y / height } as CSSProperties}
          >
            <strong>{shown.name}</strong> <span>{shown.orgs}</span>
          </p>
        ) : null}
      </div>
      <ul aria-label={label}>
        {countries.map((country) => (
          <li key={country.id}>
            <button
              type="button"
              data-on={country.id === active}
              aria-label={`${country.name}: ${country.orgs}`}
              onFocus={() => setActive(country.id)}
              onBlur={() => setActive(null)}
              {...point(country.id)}
            >
              {country.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
