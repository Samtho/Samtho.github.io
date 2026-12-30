import { achievements } from "@/data/achievements";
import { badge } from "@/data/badge";
import { capabilities } from "@/data/capabilities";
import { cases } from "@/data/cases";
import { countries } from "@/data/countries";
import world from "@/data/countryShapes.json";
import { demos } from "@/data/demos";
import { mapNodes } from "@/data/map";
import { profile } from "@/data/profile";
import { projectsByGroup, publicProjects } from "@/data/projects";
import { COMPETENCY_TAGS, type Achievement, type Case, type CompetencyTag, type Demo, type Project, type Request, type TimelineEntry } from "@/data/schema";
import { greeting, meetingClues, ticketChecks } from "@/data/clues";
import { requests } from "@/data/sprint";
import { tics, ticSample } from "@/data/tics";
import { timeline } from "@/data/timeline";
import { toolGroups, toolWorks } from "@/data/tools";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { barcode, type Barcode } from "./barcode";
import { entryRange, formatRange } from "./date";
import { toMonth, type Segment } from "./dial";
import type { Check, MeetingClues } from "./basic";
import { fill } from "./text";
import type { TicRule } from "./tics";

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
  logo?: TimelineEntry["orgLogo"];
  range: string;
  summary?: string;
  /** Lo que estudiaba a la vez que trabajaba en esta etapa. */
  studies: string[];
};

export function stations(
  segments: Segment[],
  locale: Locale,
  present: string,
): Station[] {
  return segments.flatMap(({ id, from, to }) => {
    const entry = timeline.find((item) => item.id === id);
    if (!entry) return [];
    return [
      {
        id,
        role: entry.role[locale],
        org: entry.org ?? "",
        logo: entry.orgLogo,
        range: formatRange(entry.start, entry.end, locale, present),
        summary: entry.summary?.[locale],
        studies: timeline
          .filter(
            (item) =>
              item.kind === "education" &&
              item.id !== id &&
              toMonth(item.start) <= to &&
              (item.end === null || toMonth(item.end) >= from),
          )
          .map((item) => item.role[locale]),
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
    // Un certificado se estudia, no se vive: esos salen en su propia lista.
    lived: timeline
      .filter((entry) => entry.kind !== "certification" && entry.tags.includes(tag))
      .map((entry) => ({
        id: entry.id,
        title: entry.role[locale],
        detail: [
          entry.org,
          entryRange(entry, locale, dictionary.timeline.present),
        ]
          .filter(Boolean)
          .join(", "),
      })),
  }));
}

function projectTitle(project: Project, locale: Locale): string {
  return project.headline?.[locale] ?? project.name;
}

export type MapView = {
  id: string;
  name: string;
  x: number;
  y: number;
  ring: "cycle" | "core";
  question: string;
  topics: string[];
  ai: string;
};

export function mapViews(locale: Locale): MapView[] {
  return mapNodes.map((node) => ({
    ...node,
    name: node.name[locale],
    question: node.question[locale],
    topics: node.topics.map((topic) => topic[locale]),
    ai: node.ai[locale],
  }));
}

export type DemoView = {
  id: Demo["id"];
  tab: string;
  before: string[];
  resultTitle: string;
  result: Array<{ label: string; items: string[] }>;
};

export function demoViews(locale: Locale): DemoView[] {
  return demos.map((demo) => ({
    id: demo.id,
    tab: demo.tab[locale],
    before: demo.before.map((message) => message[locale]),
    resultTitle: demo.resultTitle[locale],
    result: demo.result.map((part) => ({
      label: part.label[locale],
      items: part.items.map((item) => item[locale]),
    })),
  }));
}

export function ticViews(locale: Locale): { rules: TicRule[]; sample: string } {
  return {
    rules: tics.map((tic) => ({
      id: tic.id,
      label: tic.label[locale],
      tip: tic.tip[locale],
      patterns: locale === "es" ? tic.patterns.spanish : tic.patterns.english,
      fixes: locale === "es" ? tic.fixes.spanish : tic.fixes.english,
    })),
    sample: ticSample[locale],
  };
}

export type RequestView = Omit<Request, "name" | "voice" | "why"> &
  Record<"name" | "voice" | "why", string>;

export function requestViews(locale: Locale): RequestView[] {
  return requests.map((item) => ({
    ...item,
    name: item.name[locale],
    voice: item.voice[locale],
    why: item.why[locale],
  }));
}

export type ClueViews = { checks: Check[]; greeting: string; meeting: MeetingClues };

export function clueViews(locale: Locale): ClueViews {
  return {
    checks: ticketChecks.map((check) => ({
      label: check.label[locale],
      ask: check.ask[locale],
      clue: check.clue[locale],
    })),
    greeting: greeting[locale],
    meeting: {
      blocker: meetingClues.blocker[locale],
      task: meetingClues.task[locale],
      decision: meetingClues.decision[locale],
      open: meetingClues.open[locale],
      date: meetingClues.date[locale],
    },
  };
}

export type WorldView = {
  width: number;
  height: number;
  countries: Array<{ id: string; name: string; orgs: string; d: string; x: number; y: number }>;
};

export function worldView(locale: Locale): WorldView {
  return {
    width: world.width,
    height: world.height,
    countries: countries.map(({ id, name, orgs }) => ({
      id,
      name: name[locale],
      orgs: orgs.join(", "),
      ...world.shapes[id],
    })),
  };
}

export type ToolboxView = {
  groups: Array<{
    id: string;
    label: string;
    tools: Array<{ id: string; name: string; use: string; works: string[] }>;
  }>;
  works: Array<{ id: string; name: string }>;
};

export function toolboxView(locale: Locale): ToolboxView {
  return {
    groups: toolGroups.map((group) => ({
      id: group.id,
      label: group.label[locale],
      tools: group.tools.map((tool) => ({ ...tool, use: tool.use[locale] })),
    })),
    works: toolWorks.map((work) => ({ id: work.id, name: work.name[locale] })),
  };
}

export type AchievementView = {
  id: string;
  icon: Achievement["icon"];
  figure: string;
  unit?: string;
  title: string;
  place: string;
  how: string;
  proof?: { label: string; url: string };
};

export function achievementViews(locale: Locale): AchievementView[] {
  return achievements.map(({ id, icon, figure, unit, title, place, how, proof }) => ({
    id,
    icon,
    figure: figure[locale],
    unit,
    title: title[locale],
    place: place[locale],
    how: how[locale],
    proof: proof ? { label: proof.label[locale], url: proof.url } : undefined,
  }));
}

export type BadgeView = {
  name: string;
  role: string;
  initials: string;
  number: string;
  photo: string;
  rows: Array<{ label: string; value: string }>;
  linkedin: { url: string; handle: string };
  facts: string[];
  barcode: Barcode;
};

/** `now` en meses absolutos: el mes en que se construye el sitio, como en el dial. */
export function badgeView(locale: Locale, labels: Dictionary["badge"], now: number): BadgeView {
  const first = Math.min(
    ...timeline.filter((entry) => entry.kind === "work").map((entry) => toMonth(entry.start)),
  );
  const number = `${badge.initials}-${Math.floor(first / 12)}`;
  return {
    name: profile.name,
    role: badge.role,
    initials: badge.initials,
    number,
    photo: badge.photo,
    rows: [
      { label: labels.area, value: badge.area[locale] },
      { label: labels.experience, value: fill(labels.years, { value: Math.floor((now - first) / 12) }) },
      { label: labels.base, value: profile.location[locale].split(",")[0] ?? "" },
    ],
    linkedin: {
      url: profile.linkedin,
      handle: new URL(profile.linkedin).pathname.split("/").filter(Boolean).at(-1) ?? "",
    },
    facts: badge.facts.map((fact) => fact[locale]),
    barcode: barcode(number),
  };
}

export type CaseView = {
  id: Case["id"];
  name: string;
  problem: string;
  work: string;
  result: { value: string; label: string };
  tools: Array<{ id: string; name: string }>;
  link?: { label: string; url: string };
};

export function caseViews(locale: Locale): CaseView[] {
  const known = toolGroups.flatMap((group) => group.tools);
  return cases.map((item) => ({
    id: item.id,
    name: item.name[locale],
    problem: item.problem[locale],
    work: item.work[locale],
    result: { value: item.result.value[locale], label: item.result.label[locale] },
    tools: item.tools.map((id) => {
      const tool = known.find((candidate) => candidate.id === id);
      if (!tool) throw new Error(`Herramienta sin definir en tools.ts: ${id}`);
      return { id, name: tool.name };
    }),
    link: item.link ? { label: item.link.label[locale], url: item.link.url } : undefined,
  }));
}
