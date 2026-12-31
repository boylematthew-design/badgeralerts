import { createClient } from "@supabase/supabase-js";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuthorBox from "@/components/site/AuthorBox";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import TableOfContents from "@/components/TableOfContents";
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

  // Where to go next: a parent guide lists the guides under it, & a guide under a parent lists its
  // parent & the others beside it.
  const siblings = parent ? guides.filter((g) => g.parent_id === parent.id && g.id !== guide.id) : [];
  const related = parent ? [parent, ...siblings] : children;
  const relatedTopic = parent ? parent.topic_name || parent.title : topicName;

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article className="wrap band">
        <PageHead
          title={guide.title}
          intro={guide.description || undefined}
          crumbs={[
            { href: "/blog", label: "Guides" },
            ...(parent ? [{ href: guidePath(parent, guides), label: parent.title }] : []),
          ]}
        >
          <p className="byline">
            <Image src="/matthew-boyle.png" alt="" width={44} height={44} />
            <span>
              By <Link href="/author/matthew-boyle" rel="author">Matthew Boyle</Link>. Published{" "}
              <time dateTime={publishedAt.toISOString()}>{published}</time>
              {/* Only worth saying when it's a different day from the published date. */}
              {lastUpdated !== published && (
                <>, updated <time dateTime={updatedAt.toISOString()}>{lastUpdated}</time></>
              )}
              .
            </span>
          </p>
        </PageHead>

        <div className={tips.length > 1 ? "with-toc" : undefined}>
          {tips.length > 1 && <TableOfContents tips={tips} sections={sections} />}

          <div className="article">
            {/* Only guides with a published service page (edited in /admin/services) link to one. "an"
                before a vowel, e.g. "an Airbnb listing optimisation expert". */}
            {service && (
              <p className="note">
                If you are looking for {/^[aeiou]/i.test(service.service_name) ? "an" : "a"} {service.service_name} expert &
                services, I have a separate page on that where you can learn more:{" "}
                <Link href={`/services/${service.slug}`}>{service.service_name} expert services</Link>.
              </p>
            )}

            <h2>{headings.guide}</h2>
            {video && <GuideVideoSection video={video} />}
            {tips.length === 0 ? (
              <p>Tips for this guide are coming soon. Check back shortly.</p>
            ) : (
              <TipList tips={tips} sections={sections} />
            )}

            <AuthorBox />

            {related.length > 0 && (
              <section className="related" aria-labelledby="related-guides">
                <h2 id="related-guides">More {relatedTopic} guides</h2>
                <ul className="rows">
                  {related.map((other) => {
                    const count = tipCount(other);
                    return (
                      <li key={other.id}>
                        <Link href={guidePath(other, guides)}>{other.title}</Link>
                        <span>{count} tip{count !== 1 ? "s" : ""}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </Page>
  );
}
