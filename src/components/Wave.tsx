"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** De 0 (ruido) a 1 (senal limpia). */
  clarity: number;
  /** Cuantas ondas caben a lo ancho. Cada etapa tiene la suya. */
  pitch: number;
};

/** Ruido suave y repetible: suma de senos que nunca coinciden. */
function noise(x: number, time: number): number {
  return (
    Math.sin(x * 61.7 + time * 5.1) * 0.42 +
    Math.sin(x * 143.3 - time * 7.7) * 0.34 +
    Math.sin(x * 331.9 + time * 11.3) * 0.24
  );
}

/**
 * La senal. Se limpia cuando el dial cae de lleno en una etapa y se ensucia
 * entre dos. Solo anima mientras se ve, y con movimiento reducido pinta un
 * fotograma quieto por cada cambio.
 */
export function Wave({ clarity, pitch }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef({ clarity, pitch });
  const paintRef = useRef<() => void>(() => {});

  useEffect(() => {
    targetRef.current = { clarity, pitch };
    paintRef.current();
  }, [clarity, pitch]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(canvas);
    const main = styles.getPropertyValue("--blue").trim();
    const echo = styles.getPropertyValue("--echo").trim();
    const now = { ...targetRef.current };
    let width = 0;
    let height = 0;
    let frame = 0;
    let seen = false;

    function line(time: number, shift: number, color: string, weight: number) {
      if (!context) return;
      context.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const at = x / width;
        const envelope = Math.sin(Math.PI * at) ** 0.7;
        const clean = Math.sin(at * Math.PI * 2 * now.pitch - time * 1.6 + shift);
        const y =
          height / 2 +
          height *
            0.4 *
            envelope *
            (clean * now.clarity + noise(at + shift, time) * (1 - now.clarity));
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = color;
      context.lineWidth = weight;
      context.lineJoin = "round";
      context.stroke();
    }

    function draw(time: number) {
      context?.clearRect(0, 0, width, height);
      line(time, 0.9, echo, 2);
      line(time, 0.45, echo, 2);
      line(time, 0, main, 3.5);
    }

    function loop(stamp: number) {
      const target = targetRef.current;
      now.clarity += (target.clarity - now.clarity) * 0.14;
      now.pitch += (target.pitch - now.pitch) * 0.09;
      draw(stamp / 1000);
      frame = requestAnimationFrame(loop);
    }

    function still() {
      Object.assign(now, targetRef.current);
      draw(1);
    }

    function restart() {
      cancelAnimationFrame(frame);
      if (calm.matches) still();
      else if (seen) frame = requestAnimationFrame(loop);
    }

    paintRef.current = () => {
      if (calm.matches) still();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (calm.matches) still();
    });
    const sight = new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? false;
      restart();
    });
    resize.observe(canvas);
    sight.observe(canvas);
    calm.addEventListener("change", restart);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      sight.disconnect();
      calm.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={canvasRef} className="wave" aria-hidden="true" />;
}
