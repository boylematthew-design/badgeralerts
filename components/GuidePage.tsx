import { createClient } from "@supabase/supabase-js";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultantCTA from "@/components/ConsultantCTA";
import TableOfContents from "@/components/TableOfContents";
import AuthorByline from "@/components/AuthorByline";
import PageHero, { heroLinkClass } from "@/components/PageHero";
import { TipList } from "@/components/GuideTips";
import GuideVideoSection from "@/components/GuideVideoSection";
import { getGuideVideo } from "@/lib/guide-videos";
import { fetchGuideTips } from "@/lib/fetch-guide-tips";
import { getGuideHeadings } from "@/lib/guide-headings";
import { fetchServicePageForGuide } from "@/lib/service-pages";
import { fetchPublishedGuides, findGuideBySlug, guidePath, tipCount } from "@/lib/blog-guides";
import { BASE_URL, guideSchema, jsonLd } from "@/lib/business-schema";
import { getGuideShareImage, shareMeta } from "@/lib/share-images";

// Shared by /blog/[slug] (top-level guides) and /blog/[slug]/[child] (guides under a parent).
// Both routes look the guide up by the last part of the address, so if a guide has been moved
// or renamed in the admin, any old address permanently redirects (308) to the current one.

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function resolveGuide(slug: string) {
  const guides = await fetchPublishedGuides(supabase);
  const guide = findGuideBySlug(guides, slug);
  if (!guide) return null;
  const parent = guide.parent_id ? guides.find((g) => g.id === guide.parent_id) : undefined;
  const children = guides.filter((g) => g.parent_id === guide.id);
  return { guide, guides, parent, children, path: guidePath(guide, guides) };
}

// The meta title and description, edited per guide in /admin/blog/<id>/edit. Left blank, they fall
// back to the guide's title and description. Shared by the page's <head> and its Article schema,
// so the two match.
function guideMeta(guide: {
  title: string;
  description: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
}) {
  return {
    title: guide.meta_title || guide.title,
    description: guide.meta_description || guide.description || undefined,
  };
}

export async function guideMetadata(slug: string): Promise<Metadata> {
  const found = await resolveGuide(slug);
  if (!found) return { title: "Guide not found | Compounding Wins" };

  const { guide, path } = found;
  const shareImage = getGuideShareImage(guide.id);
  return {
    ...guideMeta(guide),
    alternates: { canonical: `${BASE_URL}${path}` },
    ...(shareImage && shareMeta(shareImage)),
  };
}

export default async function GuidePage({ slug, requestedPath }: { slug: string; requestedPath: string }) {
  const found = await resolveGuide(slug);
  if (!found) notFound();
  if (found.path !== requestedPath) permanentRedirect(found.path);

  const { guide, guides, parent, children, path } = found;

  // The same dates drive the visible "Published" / "Last updated" and the schema's datePublished /
  // dateModified, so they can't drift. published_at is set when the guide first goes live
  // (migration 017); created_at is only a fallback for a guide without one.
  const publishedAt = new Date(guide.published_at ?? guide.created_at);
  const updatedAt = new Date(guide.updated_at);
  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });
  const published = formatDate(publishedAt);
  const lastUpdated = formatDate(updatedAt);

  const [{ tips, sections }, service] = await Promise.all([
    fetchGuideTips(supabase, guide.id),
    fetchServicePageForGuide(supabase, guide.id),
  ]);
  const topicName = guide.topic_name || guide.title;
  const video = getGuideVideo(guide.id);
  const headings = getGuideHeadings(guide.id, topicName);

  // Article + breadcrumb structured data. The breadcrumb lets Google show
  // "Guides › Local SEO › Google Maps marketing".
  const url = `${BASE_URL}${path}`;
  const schema = guideSchema({
    url,
    headline: guide.title,
    description: guideMeta(guide).description,
    datePublished: publishedAt.toISOString(),
    dateModified: updatedAt.toISOString(),
    image: getGuideShareImage(guide.id)?.url,
    crumbs: [
      { name: "Guides", url: `${BASE_URL}/blog` },
      ...(parent ? [{ name: parent.title, url: `${BASE_URL}${guidePath(parent, guides)}` }] : []),
      { name: guide.title, url },
    ],
  });

  return (
    <div className="bg-paper text-ink">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <PageHero
        eyebrow="Guide"
        title={<>{guide.title}</>}
        before={
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-muted-dark">
            <Link href="/blog" className={heroLinkClass}>
              ← All guides
            </Link>
            {parent && (
              <>
                <span aria-hidden="true">/</span>
                <Link href={guidePath(parent, guides)} className={heroLinkClass}>
                  {parent.title}
                </Link>
              </>
            )}
          </nav>
        }
        intro={guide.description || undefined}
        after={
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-6">
            <AuthorByline variant="dark" />
            <span className="text-[13px] text-muted-dark">
              Published: <time dateTime={publishedAt.toISOString()}>{published}</time>
              {/* Only worth saying when it's a different day from the published date. */}
              {lastUpdated !== published && (
                <>
                  {" "}
                  <span aria-hidden="true">·</span> Last updated:{" "}
                  <time dateTime={updatedAt.toISOString()}>{lastUpdated}</time>
                </>
              )}
            </span>
          </div>
        }
      />
      <main className="max-w-[760px] mx-auto px-7 md:px-12 py-14 md:py-20">
        {/* Only guides with a published service page (edited in /admin/services) link to one. "an"
            before a vowel, e.g. "an Airbnb listing optimisation expert". */}
        {service && (
          <p className="bg-accent-light rounded-[14px] px-5 md:px-6 py-4 text-[14px] md:text-[15px] text-mid leading-[1.6] mb-12">
            If you are looking for {/^[aeiou]/i.test(service.service_name) ? "an" : "a"} {service.service_name} expert & services, I have a separate page on
            that where you can learn more:{" "}
            <Link
              href={`/services/${service.slug}`}
              className="font-medium text-accent-dark underline underline-offset-2 hover:opacity-80"
            >
              {service.service_name} expert services
            </Link>
            .
          </p>
        )}

        <h2 className="font-heading font-bold tracking-[-0.03em] text-[22px] md:text-[26px] text-ink mb-5">
          {headings.guide}
        </h2>

        {!tips || tips.length === 0 ? (
          <div className="border border-border rounded-[20px] px-8 py-12 text-center mb-4">
            <p className="text-[15px] text-mid">
              Tips for this guide are coming soon — check back shortly.
            </p>
          </div>
        ) : (
          <>
            {tips.length > 1 && (
              <TableOfContents tips={tips} sections={sections} />
            )}
            {video && <GuideVideoSection video={video} />}
            <TipList tips={tips} sections={sections} />
          </>
        )}

        {/* Sub-guides sit after the tips so readers go straight into the guide, then get somewhere to go next. */}
        {children.length > 0 && (
          <section className="mt-14">
            <h2 className="text-[11px] font-medium tracking-[0.08em] text-muted uppercase mb-3">
              More {topicName} guides
            </h2>
            <div className="space-y-3">
              {children.map((child) => {
                const count = tipCount(child);
                return (
                  <Link
                    key={child.id}
                    href={guidePath(child, guides)}
                    className="group flex items-center justify-between gap-4 border border-border rounded-[14px] px-5 py-4 hover:border-accent-dark/40 transition-colors"
                  >
                    <span className="font-heading font-bold tracking-[-0.03em] text-[17px] md:text-[19px] text-ink group-hover:text-accent-dark transition-colors">
                      {child.title}
                    </span>
                    <span className="text-[12px] text-muted flex-shrink-0">
                      {count} tip{count !== 1 ? "s" : ""}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <ConsultantCTA />
      </main>
      <Footer />
    </div>
  );
}
