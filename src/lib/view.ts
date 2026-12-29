import { capabilities } from "@/data/capabilities";
import { projectsByGroup, publicProjects } from "@/data/projects";
import { COMPETENCY_TAGS, type CompetencyTag, type Project } from "@/data/schema";
import { timeline } from "@/data/timeline";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { formatRange } from "./date";

/**
 * Traduce los datos bilingues a lo que pinta cada seccion interactiva, ya en
 * un solo idioma. Asi el navegador no descarga los textos del otro.
 */

export type AppView = {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  role: string;
  decision: string;
  stack: string[];
  thumb: string;
  liveUrl?: string;
  repoUrl?: string;
  embeds: Array<{ label: string; url: string }>;
};

export function appViews(locale: Locale): AppView[] {
  return projectsByGroup("apps").map((project) => ({
    id: project.id,
    name: project.name,
    tagline: project.tagline[locale],
    problem: project.problem[locale],
    role: project.role[locale],
    decision: project.decision[locale],
    stack: project.stack,
    thumb: project.thumb ?? project.id,
    liveUrl: project.liveUrl,
    repoUrl: project.repoUrl,
    embeds: project.embeds.map((embed) => ({
      label: embed.label[locale],
      url: embed.url,
    })),
  }));
}

export type Station = {
  id: string;
  role: string;
  org: string;
  range: string;
  summary?: string;
};

export function stations(
  ids: string[],
  locale: Locale,
  present: string,
): Station[] {
  return ids.flatMap((id) => {
    const entry = timeline.find((item) => item.id === id);
    if (!entry) return [];
    return [
      {
        id,
        role: entry.role[locale],
        org: entry.org ?? "",
        range: formatRange(entry.start, entry.end, locale, present),
        summary: entry.summary?.[locale],
      },
    ];
  });
}

export type Evidence = {
  tag: CompetencyTag;
  label: string;
  description: string;
  built: Array<{ id: string; name: string; tagline: string; thumb?: string }>;
  lived: Array<{ id: string; title: string; detail: string }>;
};

/** El orden en que se ofrecen: primero producto, la agilidad al final. */
const EVIDENCE_ORDER: CompetencyTag[] = [
  "strategy",
  "discovery",
  "data",
  "ai",
  "delivery",
  "stakeholders",
  "agile",
];

export function evidence(
  locale: Locale,
  dictionary: Dictionary,
): Evidence[] {
  // Si se anade un tag al enum y no a la lista, sale igualmente, al final.
  const order = [...new Set([...EVIDENCE_ORDER, ...COMPETENCY_TAGS])];

  return order.map((tag) => ({
    tag,
    label: dictionary.tags[tag],
    description:
      capabilities.find((item) => item.tag === tag)?.description[locale] ?? "",
    built: publicProjects()
      .filter((project) => project.tags.includes(tag))
      .map((project) => ({
        id: project.id,
        name: projectTitle(project, locale),
        tagline: project.tagline[locale],
        thumb: project.group === "apps" ? (project.thumb ?? project.id) : undefined,
      })),
    lived: timeline
      .filter((entry) => entry.tags.includes(tag))
      .map((entry) => ({
        id: entry.id,
        title: entry.role[locale],
        detail: [
          entry.org,
          entry.kind === "certification"
            ? String(entry.start)
            : formatRange(entry.start, entry.end, locale, dictionary.timeline.present),
        ]
          .filter(Boolean)
          .join(", "),
      })),
  }));
}

function projectTitle(project: Project, locale: Locale): string {
  return project.headline?.[locale] ?? project.name;
}
