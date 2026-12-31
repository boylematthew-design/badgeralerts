import { groupTips, type SectionData, type TipData } from "@/components/GuideTips";
import TipProgress from "@/components/site/TipProgress";

// The contents beside a guide: how many tips the reader has ticked off, then every tip, grouped by
// section. The groups are native <details>, so all the links are in the page's HTML even while
// closed, & they work without JavaScript.
export default function TableOfContents({ tips, sections }: { tips: TipData[]; sections: SectionData[] }) {
  const { loose, groups, numberOf } = groupTips(tips, sections);

  const list = (items: TipData[]) => (
    <ol start={numberOf(items[0])}>
      {items.map((tip) => (
        <li key={tip.id}><a href={`#${tip.anchor}`}>{tip.title}</a></li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="In this guide" className="toc">
      <strong>In this guide</strong>
      <TipProgress tipIds={tips.map((tip) => tip.id)} />
      {loose.length > 0 && (
        <details open>
          <summary>{groups.length > 0 ? "Getting started" : `All ${tips.length} tips`}</summary>
          {list(loose)}
        </details>
      )}
      {groups.map(({ section, tips: sectionTips }, i) => (
        <details key={section.id} open={loose.length === 0 && i === 0}>
          <summary>{section.title}</summary>
          <p><a href={`#${section.anchor}`}>Go to the start of this section</a></p>
          {list(sectionTips)}
        </details>
      ))}
    </nav>
  );
}
