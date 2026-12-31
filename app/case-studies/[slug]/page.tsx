import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import AuthorBox from "@/components/site/AuthorBox";
import Page from "@/components/site/Page";
import PageContents from "@/components/site/PageContents";
import PageHead from "@/components/site/PageHead";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { toAnchor } from "@/lib/anchors";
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

  const sections = study.sections.map((section) => ({ ...section, id: toAnchor(section.heading) }));

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article className="wrap band">
        <PageHead title={study.client} intro={study.summary} crumbs={[{ href: "/case-studies", label: "Case studies" }]}>
          {study.logo && (
            <Image
              src={study.logo.src}
              alt={`${study.client} logo`}
              width={study.logo.width}
              height={study.logo.height}
              sizes="150px"
              priority
              className="client-logo"
            />
          )}
        </PageHead>

        <div className="with-toc">
          <PageContents label="In this case study" items={sections.map((s) => ({ id: s.id, title: s.heading }))} />
          <div className="article">
            {study.results && (
              <ul className="results">{study.results.map((result) => <li key={result}>{result}</li>)}</ul>
            )}
            {study.intro.map((p) => <p key={p}>{p}</p>)}
            {sections.map((section) => (
              <section key={section.id}>
                <h2 id={section.id}>{section.heading}</h2>
                {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {section.image && (
                  <figure>
                    {/* Screenshots are hard to read at phone width, so each opens full size. */}
                    <a href={section.image.src} target="_blank" rel="noopener">
                      <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        width={section.image.width}
                        height={section.image.height}
                        sizes="(min-width: 900px) 720px, 100vw"
                      />
                    </a>
                    <figcaption>
                      {section.image.caption} <span className="whitespace-nowrap">(Select to enlarge.)</span>
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            <p className="visit">
              <a href={study.website} target="_blank" rel="noopener">
                Visit {study.shortName}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <AuthorBox />
          </div>
        </div>
      </article>
    </Page>
  );
}
