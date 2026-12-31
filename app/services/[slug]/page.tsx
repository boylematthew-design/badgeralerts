import { createClient } from "@supabase/supabase-js";
import { getServiceShareImage, shareMeta } from "@/lib/share-images";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import type { Metadata } from "next";
import AuthorBox from "@/components/site/AuthorBox";
import Page from "@/components/site/Page";
import PageContents from "@/components/site/PageContents";
import PageHead from "@/components/site/PageHead";
import ServicePricing from "@/components/ServicePricing";
import CaseStudyCards from "@/components/CaseStudyCards";
import RichText from "@/components/RichText";
import { getCaseStudiesForService } from "@/lib/case-studies";
import { fetchPublishedGuides, guidePath } from "@/lib/blog-guides";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { BASE_URL, jsonLd, servicePageSchema } from "@/lib/business-schema";
import type { ServicePage } from "@/lib/service-pages";

// A service page, e.g. /services/google-business-profile-maps-marketing. Every word comes from the service_pages
// table and is edited in /admin/services. Pages are being rebuilt one at a time, so an address
// with no page yet sends visitors to the matching blog guide instead (see findService).

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Old service addresses whose slug didn't match their guide's slug.
const OLD_SERVICE_ALIASES: Record<string, string> = {
  "aio-geo-optimisation": "aio",
  "airbnb-listing-optimisation": "airbnb-listing-optimisation-guide",
};

async function findService(slug: string) {
  // RLS only returns published pages to this (public) client.
  const { data: page } = await supabase.from("service_pages").select("*").eq("slug", slug).maybeSingle();
  const guides = await fetchPublishedGuides(supabase);
  if (page) {
    const guide = page.guide_id ? guides.find((g) => g.id === page.guide_id) : undefined;
    return { page: page as ServicePage, guideHref: guide ? guidePath(guide, guides) : null };
  }

  // No page at this address. Old service pages were one per guide, at the guide's slug (or an
  // alias). If that guide has a new service page, move there for good (308). If not, send visitors
  // to the guide for now (307, temporary, because the service page is coming back). Destinations
  // are always built from our own data, never from the request, so this can't be an open redirect.
  const candidates = [slug, `${slug}-guide`, OLD_SERVICE_ALIASES[slug]].filter(Boolean);
  const guide = guides.find(
    (g) => candidates.includes(g.slug) || (g.previous_slugs ?? []).some((s: string) => candidates.includes(s))
  );
  if (!guide) return null;
  const { data: newPage } = await supabase
    .from("service_pages")
    .select("slug")
    .eq("guide_id", guide.id)
    .limit(1)
    .maybeSingle();
  if (newPage) permanentRedirect(`/services/${newPage.slug}`);
  redirect(guidePath(guide, guides));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = await findService(slug);
  if (!found) return { title: "Service not found | Compounding Wins" };
  const { page } = found;
  return {
    title: page.meta_title || `${page.hero_title} | Compounding Wins`,
    description: page.meta_description || page.summary || undefined,
    alternates: { canonical: `/services/${page.slug}` },
    ...shareMeta(getServiceShareImage(page.id)),
  };
}

export default async function ServicePageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await findService(slug);
  if (!found) notFound();
  const { page, guideHref } = found;
  const services = page.services ?? [];
  const auditPrice = page.audit_price || GUIDE_PRICES.audit;
  const monthlyPrice = page.monthly_price || GUIDE_PRICES.monthly;
  const schema = servicePageSchema({
    url: `${BASE_URL}/services/${page.slug}`,
    name: page.hero_title,
    serviceType: page.service_name.charAt(0).toUpperCase() + page.service_name.slice(1),
    description: page.meta_description || page.summary,
    image: getServiceShareImage(page.id).url,
    auditPrice,
    monthlyPrice,
  });

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <div className="wrap band">
        <PageHead
          title={page.hero_title}
          intro={<RichText text={page.hero_intro} replacements={{ guide: guideHref ?? "/blog" }} />}
          crumbs={[{ href: "/services", label: "Services" }]}
        />

        <div className={services.length > 0 ? "with-toc" : undefined}>
          {services.length > 0 && (
            <PageContents
              label="On this page"
              items={[
                { id: "pricing", title: "Prices" },
                ...services.map((s) => ({ id: s.anchor, title: s.title })),
              ]}
            />
          )}

          <div className="article">
            <RichText text={page.intro_text} />

            <ServicePricing
              topicName={page.service_name}
              heading={page.pricing_heading || `What ${page.service_name} services cost`}
              intro={page.pricing_intro}
              auditPrice={auditPrice}
              monthlyPrice={monthlyPrice}
              features={page.pricing_features ?? []}
            />

            {services.length > 0 && (
              <section aria-labelledby="services-heading">
                <h2 id="services-heading">{page.services_heading || `${page.service_name} services`}</h2>
                <RichText text={page.services_intro} />
                {services.map((s) => (
                  <section key={s.anchor} id={s.anchor} aria-labelledby={`${s.anchor}-title`} className="service-item">
                    <h3 id={`${s.anchor}-title`}>{s.title}</h3>
                    {s.summary && <p>{s.summary}</p>}
                    {s.bullets.length > 0 && (
                      <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                    )}
                  </section>
                ))}
              </section>
            )}

            {(page.note_title || page.note_text) && (
              <aside className="note">
                {page.note_title && <h2>{page.note_title}</h2>}
                <RichText text={page.note_text} />
              </aside>
            )}

            <CaseStudyCards studies={getCaseStudiesForService(page.slug)} />

            <AuthorBox />
          </div>
        </div>
      </div>
    </Page>
  );
}
