"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** De 0 (ruido) a 1 (senal limpia). */
  clarity: number;
  /** Cuantas ondas caben a lo ancho. Cada etapa tiene la suya. */
  pitch: number;
  /** Medio ancho, en pixeles, del hueco donde va un logo. Lo escala --logo. */
  gap?: number;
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
export function Wave({ clarity, pitch, gap = 0 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef({ clarity, pitch, gap });
  const paintRef = useRef<() => void>(() => {});

  useEffect(() => {
    targetRef.current = { clarity, pitch, gap };
    paintRef.current();
  }, [clarity, pitch, gap]);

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
    let scale = 1;
    let fadeOut = 40;

    /** Junto al logo la senal se aplana hasta ser una linea recta. */
    function settle(x: number) {
      if (now.gap < 1) return 1;
      const near = (Math.abs(x - width / 2) - now.gap * scale) / (width * 0.2);
      const at = Math.min(1, Math.max(0, near));
      return at * at * (3 - 2 * at);
    }

    /** Abre el hueco: la linea se desvanece antes de tocar el logo. */
    function open() {
      if (!context || now.gap < 1) return;
      const reach = now.gap * scale + fadeOut;
      const fade = context.createLinearGradient(width / 2 - reach, 0, width / 2 + reach, 0);
      const edge = fadeOut / (reach * 2);
      fade.addColorStop(0, "rgb(0 0 0 / 0)");
      fade.addColorStop(edge, "rgb(0 0 0 / 1)");
      fade.addColorStop(1 - edge, "rgb(0 0 0 / 1)");
      fade.addColorStop(1, "rgb(0 0 0 / 0)");
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = fade;
      context.fillRect(width / 2 - reach, 0, reach * 2, height);
      context.globalCompositeOperation = "source-over";
    }

    function line(time: number, shift: number, color: string, weight: number) {
      if (!context) return;
      context.beginPath();
      const step = width < 500 ? 1.5 : 3;
      for (let x = 0; x <= width; x += step) {
        const at = x / width;
        const envelope = Math.sin(Math.PI * at) ** 0.7 * settle(x);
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
      open();
    }

    function loop(stamp: number) {
      const target = targetRef.current;
      now.clarity += (target.clarity - now.clarity) * 0.14;
      now.pitch += (target.pitch - now.pitch) * 0.09;
      now.gap += (target.gap - now.gap) * 0.16;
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
      scale = parseFloat(getComputedStyle(canvas).getPropertyValue("--logo")) || 1;
      fadeOut = Math.min(40, width * 0.05);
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
