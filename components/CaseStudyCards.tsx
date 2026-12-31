import Image from "next/image";
import Link from "next/link";
import { caseStudyHref, type CaseStudy } from "@/lib/case-studies";
import CaseStudyHashOpener from "@/components/CaseStudyHashOpener";

// A ruled list of case studies, each linking to the full write-up at /case-studies/[id]. Service
// pages show the ones listed in each case study's `services` (lib/case-studies.ts).
export default function CaseStudyCards({ studies }: { studies: CaseStudy[] }) {
  if (studies.length === 0) return null;

  return (
    <section aria-label={studies.length === 1 ? "Case study" : "Case studies"} className="case-list">
      {/* Old links to /services/...#case-study-x now go to the case study's own page. */}
      <CaseStudyHashOpener />
      {studies.map((study) => (
        <article key={study.id}>
          {study.logo && (
            <Image
              src={study.logo.src}
              alt={`${study.client} logo`}
              width={study.logo.width}
              height={study.logo.height}
              sizes="120px"
            />
          )}
          <div>
            <h2>{study.cardTitle}</h2>
            <p>{study.cardText}</p>
            <Link href={caseStudyHref(study)} className="tap">Read the {study.shortName} case study</Link>
          </div>
        </article>
      ))}
    </section>
  );
}
