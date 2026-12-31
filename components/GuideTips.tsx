import Link from "next/link";
import type { ReactNode } from "react";
import TipActions from "@/components/TipActions";
import TipImages from "@/components/TipImages";
import TipText from "@/components/site/TipText";
import { caseStudyHref, getCaseStudiesByIds, type CaseStudy } from "@/lib/case-studies";
import { tipImagesOf, type TipImage } from "@/lib/tip-image";
import type { TipStat } from "@/lib/tip-stats";
import type { TipTool } from "@/lib/tip-tools";
import { toolLinksForTip, type TipToolLink } from "@/lib/tool-tips";
import { getTool, type Tool } from "@/lib/tools";

export interface TipLink {
  id: string;
  url: string;
  context: string | null;
  preview_title: string | null;
  preview_description: string | null;
  preview_favicon: string | null;
  sort_order: number;
}

export interface TipData {
  id: string;
  title: string;
  anchor: string; // readable #anchor on the guide page, resolved by fetchGuideTips (lib/anchors.ts)
  content: string | null;
  image_url: string | null;
  image_alt: string | null;
  image_caption: string | null;
  images?: TipImage[] | null;
  section_id: string | null;
  news_date: string | null;
  news_headline: string | null;
  news_url: string | null;
  stats: TipStat[] | null;
  tools: TipTool[] | null;
  case_studies?: string[] | null;
  case_study_notes?: Record<string, string> | null;
  tip_links: TipLink[];
}

export interface SectionData {
  id: string;
  title: string;
  anchor: string; // readable #anchor on the guide page, resolved by fetchGuideTips (lib/anchors.ts)
  description: string | null;
  sort_order: number;
}

// "9 June 2026": British date order. The date is stored as a plain calendar day, so it's
// formatted in UTC to stop it slipping a day either side depending on the server's time zone.
function formatNewsDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// One row under a tip: what it is on the left (News, Stats, Tools...), the content on the right.
// `own` tints the rows that lead to something of mine.
function Extra({ label, own = false, children }: { label: string; own?: boolean; children: ReactNode }) {
  return (
    <div className={own ? "extra extra-own" : "extra"}>
      <strong>{label}</strong>
      <div>{children}</div>
    </div>
  );
}

function News({ date, headline, url }: { date: string | null; headline: string; url: string | null }) {
  return (
    <Extra label="News">
      <p>
        {date && <time dateTime={date}>{formatNewsDate(date)}: </time>}
        {headline}
      </p>
      {url && <p className="extra-source"><OutLink href={url}>Read the source at {getDomain(url)}</OutLink></p>}
    </Extra>
  );
}

// Each stat is followed by its own sources, by name, numbered [1], [2] when the tip has several.
function Stats({ stats }: { stats: TipStat[] }) {
  const sources = stats.flatMap((stat) => stat.sources);
  return (
    <Extra label={stats.length === 1 ? "Stat" : "Stats"}>
      {stats.map((stat) => (
        <div key={stat.text} className="extra-item">
          <p>{stat.text}</p>
          {stat.sources.length > 0 && (
            <p className="extra-source">
              {stat.sources.length === 1 ? "Source: " : "Sources: "}
              {stat.sources.map((source, i) => (
                <span key={source.url}>
                  {i > 0 && " "}
                  {sources.length > 1 && `[${sources.indexOf(source) + 1}] `}
                  <OutLink href={source.url}>{source.label}</OutLink>
                </span>
              ))}
            </p>
          )}
        </div>
      ))}
    </Extra>
  );
}

// One of my own tools that does the work for this tip (mapping in lib/tool-tips.ts). Only shows once
// the tool is live in lib/tools.ts.
function FreeTools({ links }: { links: { link: TipToolLink; tool: Tool }[] }) {
  return (
    <Extra label="Free tool" own>
      {links.map(({ link, tool }) => (
        <div key={tool.slug} className="extra-item">
          <p><Link href={`/tools/${tool.slug}`}>{tool.name}</Link></p>
          <p>{link.note}</p>
        </div>
      ))}
    </Extra>
  );
}

// Tools from other companies that help with the tip. Logos come from /public/tool-icons (downloaded
// once, so readers' browsers never call the tool's own site).
function priceOf({ paid, pricing }: TipTool) {
  const label = paid ? "Paid" : "Free";
  if (!pricing) return label;
  return /^(free|paid)\b/i.test(pricing) ? pricing : `${label}: ${pricing}`;
}

function Tools({ tools, tipTitle }: { tools: TipTool[]; tipTitle: string }) {
  const listingHref = `/contact?subject=${encodeURIComponent("Tool listing")}&tip=${encodeURIComponent(tipTitle)}`;
  return (
    <Extra label="Tools">
      <ul>
        {tools.map((tool) => (
          <li key={tool.url + tool.name} className="extra-item">
            <p>
              {tool.icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={tool.icon} alt="" width={20} height={20} loading="lazy" className="inline-logo" />
              )}
              <OutLink href={tool.url}>{tool.name}</OutLink>{" "}
              <span className="extra-cost">{priceOf(tool)}</span>
            </p>
            <p>{tool.description}</p>
          </li>
        ))}
      </ul>
      <p className="extra-source">
        Make or work on a tool that belongs here? <a href={listingHref} rel="nofollow">Get it listed</a>
      </p>
    </Extra>
  );
}

// Client work that backs the tip up, with the tip's own context for it (or the case study's summary
// if there's none), linking to the full write-up.
function CaseStudies({ studies, notes }: { studies: CaseStudy[]; notes: Record<string, string> }) {
  return (
    <Extra label={studies.length === 1 ? "Case study" : "Case studies"} own>
      {studies.map((study) => (
        <div key={study.id} className="extra-item">
          <p><Link href={caseStudyHref(study)}>{study.client}</Link></p>
          <p>{notes[study.id] || study.summary}</p>
        </div>
      ))}
    </Extra>
  );
}

function Links({ links }: { links: TipLink[] }) {
  return (
    <Extra label="Links">
      {[...links]
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((link) => (
          <div key={link.id} className="extra-item">
            <p><OutLink href={link.url}>{link.preview_title || link.url}</OutLink></p>
            {link.context && <p>{link.context}</p>}
            <p className="extra-source">{getDomain(link.url)}</p>
          </div>
        ))}
    </Extra>
  );
}

// Heading levels follow the page outline: the guide page's H2 sits above the tips, so a tip
// on its own is an H3, & a tip inside a section (itself an H3) is an H4.
function TipCard({ tip, tipNumber, level = 3 }: { tip: TipData; tipNumber: number; level?: 3 | 4 }) {
  const Heading = level === 4 ? "h4" : "h3";
  const stats = tip.stats ?? [];
  const tools = tip.tools ?? [];
  const caseStudies = getCaseStudiesByIds(tip.case_studies);
  const freeTools = toolLinksForTip(tip.id)
    .map((link) => ({ link, tool: getTool(link.tool) }))
    .filter((c): c is { link: TipToolLink; tool: Tool } => Boolean(c.tool));
  const links = tip.tip_links ?? [];
  const hasExtras =
    Boolean(tip.news_headline) || [stats, tools, caseStudies, freeTools, links].some((list) => list.length > 0);

  return (
    <div id={tip.anchor} className="tip">
      {/* Old-style #tip-3 link, kept so links shared before readable anchors still land here. */}
      <span id={`tip-${tipNumber}`} aria-hidden="true" className="old-anchor" />
      <div className="tip-head">
        <span className="tip-number"><span className="sr-only">Tip </span>{tipNumber}</span>
        <Heading>{tip.title}</Heading>
      </div>
      <TipActions tipId={tip.id} tipTitle={tip.title}>
        {tip.content && <TipText content={tip.content} baseLevel={level + 1} />}
        <TipImages images={tipImagesOf(tip)} tipTitle={tip.title} />
        {hasExtras && (
          <div className="extras">
            {tip.news_headline && <News date={tip.news_date} headline={tip.news_headline} url={tip.news_url} />}
            {stats.length > 0 && <Stats stats={stats} />}
            {freeTools.length > 0 && <FreeTools links={freeTools} />}
            {tools.length > 0 && <Tools tools={tools} tipTitle={tip.title} />}
            {caseStudies.length > 0 && <CaseStudies studies={caseStudies} notes={tip.case_study_notes ?? {}} />}
            {links.length > 0 && <Links links={links} />}
          </div>
        )}
      </TipActions>
    </div>
  );
}

// A guide's tips in reading order & numbered: tips without a section first, then each section's
// tips. The contents list & the tips below both use this, so their numbers always match.
export function groupTips(tips: TipData[], sections: SectionData[]) {
  const loose = sections.length > 0 ? tips.filter((t) => !t.section_id) : tips;
  const groups = sections
    .map((section) => ({ section, tips: tips.filter((t) => t.section_id === section.id) }))
    .filter((group) => group.tips.length > 0);
  const order = [...loose, ...groups.flatMap((g) => g.tips)];
  const numbers = new Map(order.map((tip, i) => [tip.id, i + 1]));
  return { loose, groups, numberOf: (tip: TipData) => numbers.get(tip.id) ?? 0 };
}

export function TipList({ tips, sections }: { tips: TipData[]; sections: SectionData[] }) {
  const { loose, groups, numberOf } = groupTips(tips, sections);
  return (
    <>
      {loose.map((tip) => <TipCard key={tip.id} tip={tip} tipNumber={numberOf(tip)} />)}
      {groups.map(({ section, tips: sectionTips }) => (
        <div key={section.id}>
          <div id={section.anchor} className="tip-section">
            {/* Old-style #section-<id> link, kept so links shared before still land here. */}
            <span id={`section-${section.id}`} aria-hidden="true" className="old-anchor" />
            <h3>{section.title}</h3>
            {section.description && <p>{section.description}</p>}
          </div>
          {sectionTips.map((tip) => <TipCard key={tip.id} tip={tip} tipNumber={numberOf(tip)} level={4} />)}
        </div>
      ))}
    </>
  );
}
