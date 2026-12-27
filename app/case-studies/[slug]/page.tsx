import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultantCTA from "@/components/ConsultantCTA";
import PageHero, { heroLinkClass } from "@/components/PageHero";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { BASE_URL, caseStudySchema, jsonLd } from "@/lib/business-schema";

// One page per client case study in lib/case-studies.ts; any other /case-studies/... URL is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found | Compounding Wins" };
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: `/case-studies/${study.id}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const schema = caseStudySchema({
    url: `${BASE_URL}/case-studies/${study.id}`,
    headline: study.metaTitle,
    description: study.metaDescription,
    dateModified: study.updated,
    images: [
      ...(study.logo ? [study.logo.src] : []),
      ...study.sections.flatMap((section) => (section.image ? [section.image.src] : [])),
    ],
    client: study.client,
    clientWebsite: study.website,
  });

  return (
    <div className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Navbar />
      <PageHero
        eyebrow="Case study"
        title={<>{study.client}</>}
        intro={<p>{study.summary}</p>}
        before={<Link href="/case-studies" className={heroLinkClass}>← All case studies</Link>}
        after={
          study.logo && (
            <div className="mt-8 inline-block bg-white rounded-[16px] p-4 md:p-5">
              <Image
                src={study.logo.src}
                alt={`${study.client} logo`}
                width={study.logo.width}
                height={study.logo.height}
                sizes="160px"
                priority
                className="w-[120px] md:w-[160px] h-auto"
              />
            </div>
          )
        }
      />
      <main className="max-w-[760px] mx-auto px-7 md:px-12 py-14 md:py-20">
        <div className="text-[15px] md:text-[16px] text-mid leading-[1.7]">
          <div className="space-y-4">
            {study.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {study.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="font-heading font-bold tracking-[-0.03em] text-[22px] md:text-[26px] text-ink leading-[1.25] mb-3">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.image && (
                <figure className="mt-6">
                  {/* Screenshots are hard to read at phone width, so each opens full size. */}
                  <a href={section.image.src} target="_blank" rel="noopener" className="block">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      sizes="(min-width: 768px) 660px, 100vw"
                      className="w-full h-auto rounded-[12px] border border-border"
                    />
                  </a>
                  <figcaption className="text-[13px] text-muted mt-2">
                    {section.image.caption} <span className="whitespace-nowrap">(Select to enlarge.)</span>
                  </figcaption>
                </figure>
              )}
            </section>
          ))}
          <p className="mt-12">
            <a
              href={study.website}
              target="_blank"
              rel="noopener"
              className="text-accent-dark font-medium underline underline-offset-2 hover:text-accent"
            >
              Visit {study.shortName} ↗
            </a>
          </p>
        </div>
        <ConsultantCTA />
      </main>
      <Footer />
    </div>
  );
}
