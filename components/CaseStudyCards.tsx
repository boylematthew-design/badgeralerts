import Image from "next/image";
import Link from "next/link";
import { caseStudyHref, type CaseStudy } from "@/lib/case-studies";
import CaseStudyHashOpener from "@/components/CaseStudyHashOpener";

// Short case study cards, each linking to the full write-up at /case-studies/[id]. Service pages
// show the cards listed in each case study's `services` (lib/case-studies.ts); the homepage &
// /services list show every case study. `className` sets the spacing around the cards.
export default function CaseStudyCards({
  studies,
  className = "mt-14",
}: {
  studies: CaseStudy[];
  className?: string;
}) {
  if (studies.length === 0) return null;

  return (
    <section className={`${className} space-y-4`} aria-label={studies.length === 1 ? "Case study" : "Case studies"}>
      {/* Old links to /services/...#case-study-x now go to the case study's own page. */}
      <CaseStudyHashOpener />
      {studies.map((study) => (
        <article
          key={study.id}
          className="bg-white border border-border rounded-[20px] px-6 md:px-8 py-6 md:py-7 flex flex-col sm:flex-row gap-5 sm:gap-7 sm:items-center"
        >
          {study.logo && (
            <Image
              src={study.logo.src}
              alt={`${study.client} logo`}
              width={study.logo.width}
              height={study.logo.height}
              sizes="140px"
              className="w-[110px] sm:w-[140px] h-auto flex-shrink-0"
            />
          )}
          <div>
            <div className="inline-block rounded-full bg-accent text-white text-[10px] font-medium tracking-[0.08em] uppercase px-2.5 py-1 mb-3">
              Case study
            </div>
            <h2 className="font-heading font-bold tracking-[-0.03em] text-[19px] md:text-[22px] text-ink leading-[1.25] mb-2">
              {study.cardTitle}
            </h2>
            <p className="text-[14px] md:text-[15px] text-mid leading-[1.6] mb-4">{study.cardText}</p>
            <Link
              href={caseStudyHref(study)}
              className="text-[14px] md:text-[15px] text-accent-dark font-semibold underline underline-offset-2 hover:text-accent"
            >
              Read the {study.shortName} case study →
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
