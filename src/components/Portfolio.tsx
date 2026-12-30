/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { badge } from "@/data/badge";
import { productCase } from "@/data/case";
import { faq } from "@/data/faq";
import { method } from "@/data/method";
import { metrics } from "@/data/metrics";
import { profile } from "@/data/profile";
import { projectsByGroup } from "@/data/projects";
import type { TimelineEntry } from "@/data/schema";
import { SPRINT_DAYS } from "@/data/sprint";
import { timeline } from "@/data/timeline";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/getDictionary";
import { hasCv } from "@/lib/assets";
import { entryRange, formatRange } from "@/lib/date";
import { buildSegments } from "@/lib/dial";
import { personJsonLd } from "@/lib/metadata";
import { SECTIONS, type SectionId } from "@/lib/sections";
import { fill } from "@/lib/text";
import { achievementViews, appViews, automationViews, badgeView, clueViews, demoViews, evidence, mapViews, requestViews, stations, ticViews, toolboxView, worldView } from "@/lib/view";
import { Achievements } from "./Achievements";
import { JumpArrow, LinkedInIcon, OutArrow } from "./Arrow";
import { Automations } from "./Automations";
import { Badge } from "./Badge";
import { Capabilities } from "./Capabilities";
import { Certificate } from "./Certificate";
import { Contact } from "./Contact";
import { Dial } from "./Dial";
import { MadridClock } from "./MadridClock";
import { Nav } from "./Nav";
import { ProductMap } from "./ProductMap";
import { Projects } from "./Projects";
import { SectionMark } from "./SectionMark";
import { SkillDemo } from "./SkillDemo";
import { Toolbox } from "./Toolbox";
import { WorldMap } from "./WorldMap";

type Props = { locale: Locale };

export function Portfolio({ locale }: Props) {
  const t = getDictionary(locale);
  // El mes se fija al construir el sitio: es el extremo derecho del dial.
  const today = new Date();
  const month = today.getFullYear() * 12 + today.getMonth();
  const segments = buildSegments(timeline, month);
  const [skills, integrations] = projectsByGroup("ai");
  // La portada no lleva marca: por eso "about" es la 1.
  const mark = (id: Exclude<SectionId, "overview">) => (
    <SectionMark number={SECTIONS.indexOf(id)} label={t.marks[id]} />
  );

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
      <Nav locale={locale} name={profile.name} role={badge.role} photo={profile.photo} dictionary={t} />

      <main id="main">
        <div id="overview" className="wrap hero">
          <h1>
            {t.hero.title}
          </h1>
          <div className="hero__side">
            <p>{t.hero.lead}</p>
            <div className="acts">
              <a className="btn" href="#contact-title">
                {t.contact.write}
              </a>
              <a className="btn alt" href="#apps">
                {t.hero.viewProjects}
                <JumpArrow />
              </a>
              <a className="btn alt btn--icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <Dial
            stations={stations(
              segments,
              locale,
              t.timeline.present,
            )}
            segments={segments}
            dictionary={t.dial}
          />
        </div>

        <section id="about" className="wrap block about" aria-labelledby="about-title">
          {mark("about")}
          <h2 id="about-title">{t.about.title}</h2>
          <Badge badge={badgeView(locale, t.badge, month)} dictionary={t.badge} />
          <div className="about__bio">
            {profile.bio[locale].split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="reach">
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
            <WorldMap {...worldView(locale)} label={t.about.countries} />
          </div>
        </section>

        <Achievements items={achievementViews(locale)} dictionary={t.achievements} mark={mark("achievements")} />
        <Projects apps={appViews(locale)} dictionary={t.apps} mark={mark("apps")} />
        <Capabilities items={evidence(locale, t)} dictionary={t.capabilities} mark={mark("capabilities")} />

        <section id="method" className="wrap block" aria-labelledby="method-title">
          {mark("method")}
          <h2 id="method-title">{t.method.title}</h2>
          <blockquote>
            <p>“{t.method.quote}”</p>
          </blockquote>
          <div className="case">
            <h3>{productCase.title[locale]}</h3>
            <ol className="steps">
              {productCase.steps.map((step) => (
                <li key={step.id}>
                  <h4>{step.title[locale]}</h4>
                  <p>{step.description[locale]}</p>
                </li>
              ))}
            </ol>
            <a className="link" href={productCase.link.url} target="_blank" rel="noreferrer">
              {productCase.link.label[locale]}
              <OutArrow />
            </a>
          </div>
          <Automations items={automationViews(locale)} dictionary={t.automation} />
          <ProductMap nodes={mapViews(locale)} dictionary={t.method} />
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
          {mark("mis-skills")}
          <div className="head">
            <h2 id="system-title">{t.system.title}</h2>
            <p>{t.system.lead}</p>
          </div>
          <SkillDemo
            tics={ticViews(locale)}
            requests={requestViews(locale)}
            capacity={SPRINT_DAYS}
            demos={demoViews(locale)}
            clues={clueViews(locale)}
            locale={locale}
            dictionary={t.system}
          />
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
          {mark("timeline")}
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

        <Toolbox {...toolboxView(locale)} dictionary={t.tools} mark={mark("tools")} />

        <section id="faq" className="wrap block faq" aria-labelledby="faq-title">
          {mark("faq")}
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
          formKey={profile.formKey}
          cv={hasCv ? profile.cvPath : undefined}
          dictionary={t.contact}
          mark={mark("contact")}
        />
      </main>

      <footer className="wrap foot">
        <p>{profile.name}</p>
        <p>
          {t.footer.time} <MadridClock locale={locale} />
        </p>
        <a className="link" href="#overview">
          {t.footer.top}
          <JumpArrow up />
        </a>
      </footer>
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

/** Trabajo y formacion se despliegan. Las certificaciones ensenian su imagen. */
function CvEntry({ entry, locale, dictionary }: CvEntryProps) {
  const present = dictionary.timeline.present;
  const range = entryRange(entry, locale, present);
  const certificate = entry.certificate ? (
    <Certificate
      id={entry.id}
      {...entry.certificate}
      alt={fill(dictionary.timeline.certificateAlt, { name: entry.role[locale] })}
      label={fill(dictionary.timeline.viewCertificate, { name: entry.role[locale] })}
      close={dictionary.timeline.close}
    />
  ) : null;
  const row = (
    <span className="cv__row">
      <strong>{entry.role[locale]}</strong>
      <span className="cv__org">
        <span>{entry.org}</span>
        {entry.orgLogo ? <img {...entry.orgLogo} data-symbol={entry.orgLogo.width === entry.orgLogo.height} alt="" loading="lazy" /> : null}
      </span>
      <span className="num">{range}</span>
    </span>
  );
  if (entry.kind === "certification") {
    return (
      <div className="fold fold--still">
        {row}
        {certificate}
      </div>
    );
  }

  return (
    <details className="fold">
      <summary>
        {row}
        <Plus />
      </summary>
      {entry.summary ? <p>{entry.summary[locale]}</p> : null}
      {entry.highlights.length > 0 ? (
        <ul className="cv__done">
          {entry.highlights.map((highlight) => (
            <li key={highlight.es}>{highlight[locale]}</li>
          ))}
        </ul>
      ) : null}
      {certificate}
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
