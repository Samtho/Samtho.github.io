/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { fill } from "@/lib/text";
import type { ToolboxView } from "@/lib/view";

type Props = ToolboxView & { dictionary: Dictionary["tools"]; mark: ReactNode };

type Peek = { id: string; x: number; y: number; end: boolean };

/**
 * Las herramientas, agrupadas por lo que Sam hace con ellas. En reposo todos los
 * logos van en el azul de la pagina; el color aparece al pasar por uno o al
 * elegir un trabajo, que enciende los que se usaron en el.
 */
export function Toolbox({ groups, works, dictionary, mark }: Props) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [work, setWork] = useState<string | null>(null);
  const [peek, setPeek] = useState<Peek | null>(null);

  // Al llegar a cada fila, una ola de color la recorre una sola vez.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-seen", "true");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    boardRef.current?.querySelectorAll(".tools__group").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const tools = groups.flatMap((group) => group.tools);
  const shown = tools.find((tool) => tool.id === peek?.id);
  const lit = work ? tools.filter((tool) => tool.works.includes(work)).length : tools.length;

  /** La etiqueta nace en el borde de la herramienta: el izquierdo o, en la mitad derecha, el derecho. */
  function open(id: string, node: HTMLElement) {
    const board = boardRef.current?.getBoundingClientRect();
    if (!board) return;
    const box = node.getBoundingClientRect();
    const end = box.left + box.width / 2 > board.left + board.width / 2;
    setPeek({ id, x: end ? board.right - box.right : box.left - board.left, y: box.top - board.top, end });
  }

  /** Cada herramienta cierra solo la suya: al bajar con el teclado, el raton quieto no borra la nueva. */
  function close(id: string) {
    setPeek((current) => (current?.id === id ? null : current));
  }

  return (
    <section id="tools" className="wrap block" aria-labelledby="tools-title">
      {mark}
      <div className="head">
        <h2 id="tools-title">{dictionary.title}</h2>
        <p>
          {dictionary.lead} <span className="works__lead">{dictionary.leadWork}</span>
        </p>
      </div>
      <div className="works" role="group" aria-label={dictionary.pick}>
        {works.map((item) => (
          <button
            key={item.id}
            type="button"
            className="chip"
            aria-pressed={item.id === work}
            onClick={() => {
              setWork(item.id === work ? null : item.id);
              setPeek(null);
            }}
          >
            {item.name}
          </button>
        ))}
        <p className="num" role="status">
          {fill(work ? dictionary.some : dictionary.all, { n: lit, total: tools.length })}
        </p>
      </div>
      <div className="tools" ref={boardRef}>
        {groups.map((group) => (
          <div key={group.id} className="tools__group">
            <h3>{group.label}</h3>
            <ul>
              {group.tools.map((tool, index) => (
                <li key={tool.id} style={{ "--i": index } as CSSProperties}>
                  <button
                    type="button"
                    className="tool"
                    aria-label={`${tool.name}: ${tool.use}`}
                    data-on={work ? tool.works.includes(work) : undefined}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") open(tool.id, event.currentTarget);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") close(tool.id);
                    }}
                    onFocus={(event) => open(tool.id, event.currentTarget)}
                    onBlur={() => close(tool.id)}
                    onClick={(event) => open(tool.id, event.currentTarget)}
                  >
                    <span className="tool__logo">
                      <img src={`/tools/${tool.id}.svg`} alt="" width={24} height={24} loading="lazy" />
                      <img className="tool__colour" src={`/tools/${tool.id}.svg`} alt="" width={24} height={24} loading="lazy" />
                    </span>
                    {tool.name}
                    <span className="sr">: {tool.use}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {shown && peek ? (
          <p
            key={shown.id}
            className="peek tools__peek"
            aria-hidden="true"
            data-end={peek.end}
            style={{ "--x": `${peek.x}px`, "--y": `${peek.y}px` } as CSSProperties}
          >
            {shown.use}
          </p>
        ) : null}
      </div>
    </section>
  );
}
