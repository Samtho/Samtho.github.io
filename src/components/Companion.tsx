/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { follow, readProgress, settled, type Spring } from "@/lib/follow";
import { onSkill, type Skill } from "@/lib/skill";

type Props = {
  /** Retrato recortado, con fondo transparente. */
  photo: string;
  dictionary: Dictionary["companion"];
};

type Section = keyof Dictionary["companion"]["hints"] | "mis-skills";

/** Lo que se agita la senal: 0 es quieta, 1 es ruido completo. */
const LOUD = 2600;

/**
 * La foto que acompania la lectura. Baja por el margen a la vez que avanza la
 * pagina, se inclina con la velocidad y dice que se puede tocar en cada seccion.
 * El anillo es la misma senal del dial: ruido al moverse, limpia al parar.
 * Si no hay movimiento no pinta nada; con movimiento reducido se queda quieta.
 */
export function Companion({ photo, dictionary }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLCanvasElement>(null);
  const [section, setSection] = useState<Section>("overview");
  const [skill, setSkill] = useState<Skill>("detector");
  const hint = section === "mis-skills" ? dictionary.skills[skill] : dictionary.hints[section];

  // En las skills el consejo depende de cual este abierta.
  useEffect(() => onSkill(setSkill), []);

  useEffect(() => {
    // Una linea a media pantalla: manda la seccion que la cruza.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id as Section);
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const id of [...Object.keys(dictionary.hints), "mis-skills"]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [dictionary.hints]);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const context = ring?.getContext("2d");
    if (!root || !ring || !context) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(ring);
    const main = styles.getPropertyValue("--blue").trim();
    const echo = styles.getPropertyValue("--echo").trim();

    let size = 0;
    let travel = 0;
    let page = 0;
    let drop: Spring = { value: 0, speed: 0 };
    let lean: Spring = { value: 0, speed: 0 };
    let lookX: Spring = { value: 0, speed: 0 };
    let lookY: Spring = { value: 0, speed: 0 };
    let energy = 0;
    let phase = 0;
    const look = { x: 0, y: 0 };
    let lastScroll = window.scrollY;
    let lastTime = 0;
    let frame = 0;

    function measure() {
      if (!root || !ring || !context) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      size = ring.clientWidth;
      ring.width = size * ratio;
      ring.height = size * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // En pantallas estrechas vive en la cabecera y no recorre nada.
      travel = parseFloat(getComputedStyle(root).getPropertyValue("--travel")) || 0;
      travel *= window.innerHeight;
      page = document.documentElement.scrollHeight;
    }

    function circle(shift: number, color: string, weight: number) {
      if (!context) return;
      const middle = size / 2;
      const radius = size * 0.385;
      const steps = 120;
      context.beginPath();
      for (let index = 0; index <= steps; index += 1) {
        const angle = (index / steps) * Math.PI * 2;
        const clean = Math.sin(angle * 9 + phase + shift) * size * 0.011;
        const noise =
          (Math.sin(angle * 17 + phase * 3.1 + shift) * 0.5 +
            Math.sin(angle * 31 - phase * 4.7) * 0.3 +
            Math.sin(angle * 47 + phase * 6.3 + shift) * 0.2) *
          size *
          0.085;
        const reach = radius + clean * (1 - energy) + noise * energy;
        const x = middle + Math.cos(angle) * reach;
        const y = middle + Math.sin(angle) * reach;
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      context.strokeStyle = color;
      context.lineWidth = weight;
      context.lineJoin = "round";
      context.stroke();
    }

    function paint() {
      if (!root || !context) return;
      context.clearRect(0, 0, size, size);
      circle(1.8, echo, 1.5);
      circle(0.9, echo, 1.5);
      circle(0, main, 2.5);
      root.style.setProperty("--drop", `${drop.value.toFixed(2)}px`);
      root.style.setProperty("--lean", `${lean.value.toFixed(2)}deg`);
      root.style.setProperty("--look-x", lookX.value.toFixed(3));
      root.style.setProperty("--look-y", lookY.value.toFixed(3));
    }

    function loop(stamp: number) {
      const seconds = lastTime ? Math.min((stamp - lastTime) / 1000, 0.1) : 1 / 60;
      lastTime = stamp;
      const scroll = window.scrollY;
      const velocity = seconds > 0 ? (scroll - lastScroll) / seconds : 0;
      lastScroll = scroll;

      const target = readProgress(scroll, page, window.innerHeight) * travel;
      const tilt = Math.max(-14, Math.min(14, velocity / 160));
      drop = follow(drop, target, seconds);
      lean = follow(lean, tilt, seconds);
      lookX = follow(lookX, look.x, seconds);
      lookY = follow(lookY, look.y, seconds);
      const loud = Math.min(1, Math.abs(velocity) / LOUD);
      energy += (loud - energy) * (loud > energy ? 0.3 : 0.06);
      phase += seconds * (1.4 + energy * 6);
      paint();

      const still =
        energy < 0.01 &&
        settled(drop, target, 0.2) &&
        settled(lean, 0, 0.1) &&
        settled(lookX, look.x, 0.01) &&
        settled(lookY, look.y, 0.01);
      if (still) {
        frame = 0;
        lastTime = 0;
      } else frame = requestAnimationFrame(loop);
    }

    function wake() {
      if (!calm.matches && !frame) frame = requestAnimationFrame(loop);
    }

    /** Sin movimiento: el sitio de partida y el anillo limpio. */
    function rest() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      energy = 0;
      drop = { value: 0, speed: 0 };
      lean = { value: 0, speed: 0 };
      lookX = { value: 0, speed: 0 };
      lookY = { value: 0, speed: 0 };
      paint();
    }

    function onPointer(event: PointerEvent) {
      if (!root || event.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.width / 2);
      const far = Math.hypot(x, y) || 1;
      const pull = Math.min(1, far / 260);
      look.x = (x / far) * pull;
      look.y = (y / far) * pull;
      wake();
    }

    function refresh() {
      measure();
      if (calm.matches) rest();
      else {
        paint();
        wake();
      }
    }

    const resize = new ResizeObserver(refresh);
    // El alto del documento cambia al desplegar respuestas o abrir una app.
    resize.observe(document.body);
    resize.observe(ring);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("pointermove", onPointer, { passive: true });
    calm.addEventListener("change", refresh);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("pointermove", onPointer);
      calm.removeEventListener("change", refresh);
    };
  }, []);

  return (
    <div className="companion" ref={rootRef}>
      <a className="companion__face" href="#contact-title" aria-label={dictionary.label}>
        <span className="companion__disc" />
        <canvas ref={ringRef} className="companion__ring" aria-hidden="true" />
        <span className="companion__cut">
          <img src={photo} alt="" width={400} height={472} />
        </span>
      </a>
      {/* Repite de otra forma lo que cada seccion ya dice: no se lee en voz alta. */}
      <p className="companion__hint" key={hint} aria-hidden="true">
        {hint}
      </p>
    </div>
  );
}
