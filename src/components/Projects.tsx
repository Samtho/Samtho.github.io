"use client";

/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { fill } from "@/lib/text";
import type { AppView } from "@/lib/view";
import { OutArrow } from "./Arrow";

type Props = {
  apps: AppView[];
  dictionary: Dictionary["apps"];
  mark: ReactNode;
};

/** La URL sin protocolo, como la pinta la barra de un navegador. */
const pretty = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/**
 * Lista de apps a un lado y la elegida al otro. El iframe solo existe despues
 * de pulsar "Usar aqui": cargar las apps de golpe hunde el rendimiento.
 */
export function Projects({ apps, dictionary, mark }: Props) {
  const [active, setActive] = useState(apps[0]?.id);
  const [running, setRunning] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // #jano abre Jano, venga de fuera o de otra seccion de la pagina.
  useEffect(() => {
    function open(id: string, smooth: boolean) {
      if (!apps.some((app) => app.id === id)) return false;
      setActive(id);
      setRunning(null);
      sectionRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
      return true;
    }
    function onHash() {
      open(window.location.hash.slice(1), false);
    }
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!id || event.metaKey || event.ctrlKey) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (open(id, !calm)) {
        event.preventDefault();
        window.history.replaceState(null, "", `#${id}`);
      }
    }
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [apps]);

  function choose(id: string) {
    setActive(id);
    setRunning(null);
  }

  function onKeyDown(event: KeyboardEvent) {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const at = apps.findIndex((app) => app.id === active);
    const next = apps[(at + move + apps.length) % apps.length];
    if (!next) return;
    choose(next.id);
    tabsRef.current?.querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  }

  return (
    <section id="apps" ref={sectionRef} className="wrap block" aria-labelledby="apps-title">
      {mark}
      <div className="head">
        <h2 id="apps-title">{dictionary.title}</h2>
        <p className="only-wide">{dictionary.lead}</p>
      </div>

      <div className="apps">
        <div
          ref={tabsRef}
          className="apps__tabs"
          role="tablist"
          aria-label={dictionary.list}
          onKeyDown={onKeyDown}
        >
          {apps.map((app) => (
            <button
              key={app.id}
              id={`tab-${app.id}`}
              type="button"
              role="tab"
              aria-selected={app.id === active}
              aria-controls={app.id}
              tabIndex={app.id === active ? 0 : -1}
              onClick={() => choose(app.id)}
            >
              {app.name}
            </button>
          ))}
        </div>

        {apps.map((app) => {
          const embed = app.embeds.find((item) => item.url === running);
          const url = embed?.url ?? app.liveUrl;
          return (
            <div
              key={app.id}
              id={app.id}
              className="app"
              role="tabpanel"
              aria-labelledby={`tab-${app.id}`}
              hidden={app.id !== active}
            >
              <div className="win">
                {url ? <p className="win__bar num">{pretty(url)}</p> : null}
                {embed ? (
                  <iframe src={embed.url} title={fill(dictionary.frameTitle, { name: app.name })} />
                ) : (
                  <img
                    src={`/thumbs/${app.thumb}.webp`}
                    srcSet={`/thumbs/${app.thumb}-480.webp 480w, /thumbs/${app.thumb}-800.webp 800w, /thumbs/${app.thumb}.webp 1280w`}
                    sizes="(max-width: 900px) 92vw, 860px"
                    width={1280}
                    height={800}
                    loading="lazy"
                    alt={fill(dictionary.thumbAlt, { name: app.name })}
                  />
                )}
              </div>

              <div className="app__acts">
                {embed ? (
                  <button type="button" className="btn only-wide" onClick={() => setRunning(null)}>
                    {dictionary.close}
                  </button>
                ) : (
                  app.embeds.map((item, position) => (
                    <button
                      key={item.url}
                      type="button"
                      className={position === 0 ? "btn only-wide" : "btn alt only-wide"}
                      onClick={() => setRunning(item.url)}
                    >
                      {app.embeds.length > 1
                        ? `${dictionary.use}: ${item.label}`
                        : dictionary.use}
                    </button>
                  ))
                )}
                {url ? (
                  <a className="btn alt app__open" href={url} target="_blank" rel="noreferrer">
                    {dictionary.open}
                    <OutArrow />
                  </a>
                ) : null}
                {app.repoUrl ? (
                  <a className="link" href={app.repoUrl} target="_blank" rel="noreferrer">
                    {dictionary.repo}
                    <OutArrow />
                  </a>
                ) : null}
              </div>

              <h3>{app.name}</h3>
              <p className="app__tag">{app.tagline}</p>
              <dl className="app__facts">
                <div>
                  <dt>{dictionary.problem}</dt>
                  <dd>{app.problem}</dd>
                </div>
                <div>
                  <dt>{dictionary.decision}</dt>
                  <dd>{app.decision}</dd>
                </div>
                <div>
                  <dt>{dictionary.role}</dt>
                  <dd>{app.role}</dd>
                </div>
                <div>
                  <dt>{dictionary.stack}</dt>
                  <dd>{app.stack.join(", ")}</dd>
                </div>
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
}
