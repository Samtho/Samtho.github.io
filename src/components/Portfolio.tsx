/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { faq } from "@/data/faq";
import { method } from "@/data/method";
import { metrics } from "@/data/metrics";
import { profile } from "@/data/profile";
import { projectsByGroup } from "@/data/projects";
import type { TimelineEntry } from "@/data/schema";
import { timeline } from "@/data/timeline";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/getDictionary";
import { hasCv } from "@/lib/assets";
import { formatRange } from "@/lib/date";
import { buildSegments } from "@/lib/dial";
import { personJsonLd } from "@/lib/metadata";
import { fill } from "@/lib/text";
import { appViews, evidence, stations } from "@/lib/view";
import { Capabilities } from "./Capabilities";
import { Contact } from "./Contact";
import { Dial } from "./Dial";
import { Fault } from "./Fault";
import { Nav } from "./Nav";
import { Projects } from "./Projects";
import { SkillDemo } from "./SkillDemo";

type Props = { locale: Locale };

export function Portfolio({ locale }: Props) {
  const t = getDictionary(locale);
  // El mes se fija al construir el sitio: es el extremo derecho del dial.
  const today = new Date();
  const segments = buildSegments(
    timeline,
    today.getFullYear() * 12 + today.getMonth(),
  );
  const [skills, integrations] = projectsByGroup("ai");

  return (
    // El lang va aqui ademas de en <html>, porque las dos rutas comparten layout.
    <div lang={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd(locale) }}
      />
      <a href="#main" className="skip">
        {t.nav.skipToContent}
      </a>
      <Nav locale={locale} name={profile.name} email={profile.email} dictionary={t} />

      <main id="main">
        <div id="overview" className="wrap hero">
          <h1>
            {t.hero.before} <span className="hl">{t.hero.mark}</span>
          </h1>
          <div className="hero__side">
            <p>{t.hero.lead}</p>
            <div className="acts">
              <a className="btn" href={`mailto:${profile.email}`}>
                {t.contact.write}
              </a>
              <a className="btn alt" href="#apps">
                {t.hero.viewProjects}
              </a>
            </div>
          </div>
          <Dial
            stations={stations(
              segments.map((segment) => segment.id),
              locale,
              t.timeline.present,
            )}
            segments={segments}
            dictionary={t.dial}
          />
        </div>

        <section id="about" className="wrap block about" aria-labelledby="about-title">
          <div className="about__side">
            <h2 id="about-title">{t.about.title}</h2>
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} width={800} height={1000} loading="lazy" />
            ) : null}
            <ul className="facts">
              {metrics.map((metric) => (
                <li key={metric.id}>
                  <p>
                    {metric.baseline !== undefined
                      ? `${fill(t.about.from, { value: decimal(metric.baseline, locale) })} `
                      : null}
                    <strong className="num">
                      {decimal(metric.value, locale)}
                      {metric.suffix}
                    </strong>{" "}
                    {metric.label[locale]}
                  </p>
                  {metric.source ? <small>{metric.source[locale]}</small> : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="about__bio">
            {profile.bio[locale].split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <Projects apps={appViews(locale)} dictionary={t.apps} />
        <Capabilities items={evidence(locale, t)} dictionary={t.capabilities} />

        <section id="method" className="wrap block" aria-labelledby="method-title">
          <h2 id="method-title">{t.method.title}</h2>
          <blockquote>
            <p>“{t.method.quote}”</p>
          </blockquote>
          <Fault locale={locale} dictionary={t.method} />
          <ol className="steps">
            {method.map((step) => (
              <li key={step.id}>
                <h3>{step.title[locale].replace(/\.$/, "")}</h3>
                <p>{step.description[locale]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="mis-skills" className="wrap block" aria-labelledby="system-title">
          <div className="head">
            <h2 id="system-title">{t.system.title}</h2>
            <p>{t.system.lead}</p>
          </div>
          <SkillDemo locale={locale} dictionary={t.system} />
          <ul className="families">
            {skills?.families.map((family) => (
              <li key={family.label.es}>
                <h3>{family.label[locale]}</h3>
                <p>{family.description[locale]}</p>
              </li>
            ))}
            {integrations ? (
              <li id={integrations.id}>
                <h3>{integrations.headline?.[locale] ?? integrations.name}</h3>
                <p>{integrations.tagline[locale]}</p>
              </li>
            ) : null}
          </ul>
        </section>

        <section id="timeline" className="wrap block" aria-labelledby="timeline-title">
          <h2 id="timeline-title">{t.timeline.title}</h2>
          {(["work", "education", "certification"] as const).map((kind) => (
            <div key={kind} className="cv">
              <h3>{t.timeline[kind]}</h3>
              <ul>
                {timeline
                  .filter((entry) => entry.kind === kind)
                  .map((entry) => (
                    <li key={entry.id}>
                      <CvEntry entry={entry} locale={locale} dictionary={t} />
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="faq" className="wrap block faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faq.title}</h2>
          <div>
            {faq.map((item) => (
              <details key={item.id} className="fold" name="faq">
                <summary>
                  <span>{item.question[locale]}</span>
                  <Plus />
                </summary>
                <p>{item.answer[locale]}</p>
              </details>
            ))}
          </div>
        </section>

        <Contact
          email={profile.email}
          linkedin={profile.linkedin}
          github={profile.github}
          cv={hasCv ? profile.cvPath : undefined}
          dictionary={t.contact}
        />
      </main>
    </div>
  );
}

function decimal(value: number | string, locale: Locale): string {
  return typeof value === "number" ? value.toLocaleString(locale) : value;
}

function Plus() {
  return (
    <svg className="plus" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

type CvEntryProps = {
  entry: TimelineEntry;
  locale: Locale;
  dictionary: Dictionary;
};

/** Se despliega solo si hay algo dentro. Un cargo sin detalle queda fijo. */
function CvEntry({ entry, locale, dictionary }: CvEntryProps) {
  const present = dictionary.timeline.present;
  const range =
    entry.kind === "certification"
      ? entry.start
      : formatRange(entry.start, entry.end, locale, present);
  const row = (
    <span className="cv__row">
      <strong>{entry.role[locale]}</strong>
      <span>{entry.org}</span>
      <span className="num">{range}</span>
    </span>
  );
  const hasDetail = entry.summary || entry.roles?.length || entry.highlights.length > 0;
  if (!hasDetail) return <div className="fold fold--still">{row}</div>;

  return (
    <details className="fold">
      <summary>
        {row}
        <Plus />
      </summary>
      {entry.summary ? <p>{entry.summary[locale]}</p> : null}
      {entry.highlights.map((highlight) => (
        <p key={highlight.es}>{highlight[locale]}</p>
      ))}
      {entry.roles?.length ? (
        <ul className="cv__roles">
          {entry.roles.map((role) => (
            <li key={String(role.start)}>
              <span>
                {role.role[locale]}
                {role.context ? `. ${role.context[locale]}` : null}
              </span>
              <span className="num">{formatRange(role.start, role.end, locale, present)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </details>
  );
}
