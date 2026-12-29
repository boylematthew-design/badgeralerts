import { createClient } from "@supabase/supabase-js";
import { getServiceShareImage, shareMeta } from "@/lib/share-images";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultantCTA from "@/components/ConsultantCTA";
import PageHero, { heroLinkClass } from "@/components/PageHero";
import ServicePricing from "@/components/ServicePricing";
import CaseStudyCards from "@/components/CaseStudyCards";
import RichText from "@/components/RichText";
import ServiceGraphic, { hasServiceGraphic } from "@/components/ServiceGraphic";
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
    <div className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Navbar />
      <PageHero
        eyebrow="Service"
        title={<>{page.hero_title}</>}
        before={<Link href="/services" className={heroLinkClass}>← All services</Link>}
        intro={
          <div className="space-y-4">
            <RichText
              text={page.hero_intro}
              linkClass="text-lime underline underline-offset-2 hover:opacity-80"
              replacements={{ guide: guideHref ?? "/blog" }}
            />
          </div>
        }
      />

      <main className="py-14 md:py-20">
        <div className="max-w-[760px] mx-auto px-7 md:px-12">
          {page.intro_text && (
            <div className="mb-12 md:mb-14">
              <RichText
                text={page.intro_text}
                className="text-[16px] md:text-[18px] text-ink leading-[1.65] mb-4 last:mb-0"
              />
            </div>
          )}

          {services.length > 0 && (
            <section aria-labelledby="services-heading">
              <h2
                id="services-heading"
                className="font-heading font-extrabold tracking-[-0.04em] text-[26px] md:text-[34px] leading-[1.1] text-ink mb-3"
              >
                {page.services_heading || `${page.service_name} services`}
              </h2>
              <RichText text={page.services_intro} className="text-[15px] md:text-[16px] text-mid leading-[1.6] mb-6" />

              {/* Quick links to each service further down the page. */}
              <nav aria-label="Services on this page">
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map((s, i) => (
                    <li key={s.anchor}>
                      <a
                        href={`#${s.anchor}`}
                        className="group flex items-start gap-3 h-full border border-border rounded-[16px] px-4 py-3.5 bg-white hover:border-accent transition-colors"
                      >
                        <span className="font-heading font-bold text-[13px] text-accent mt-[2px]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[14px] md:text-[15px] font-semibold text-ink leading-[1.35] group-hover:text-accent transition-colors">
                          {s.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </section>
          )}
        </div>

        {services.length > 0 && (
          <div className="max-w-[1100px] mx-auto px-7 md:px-12 mt-14 md:mt-20 space-y-14 md:space-y-20">
            {services.map((s, i) => {
              const graphic = hasServiceGraphic(s.graphic);
              return (
                <section
                  key={s.anchor}
                  id={s.anchor}
                  aria-labelledby={`${s.anchor}-title`}
                  className={`scroll-mt-[96px] grid grid-cols-1 gap-7 md:gap-12 items-center ${graphic ? "md:grid-cols-2" : ""}`}
                >
                  <div className={graphic && i % 2 === 1 ? "md:order-2" : ""}>
                    <div className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase mb-3">
                      Service {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3
                      id={`${s.anchor}-title`}
                      className="font-heading font-bold tracking-[-0.03em] text-[22px] md:text-[28px] leading-[1.15] text-ink mb-3"
                    >
                      {s.title}
                    </h3>
                    {s.summary && <p className="text-[15px] md:text-[16px] text-mid leading-[1.6] mb-4">{s.summary}</p>}
                    {s.bullets.length > 0 && (
                      <ul className="space-y-2.5">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-[14px] md:text-[15px] text-mid leading-[1.55]">
                            <span className="text-accent font-semibold flex-shrink-0">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {graphic && (
                    <div className={i % 2 === 1 ? "md:order-1" : ""}>
                      <ServiceGraphic name={s.graphic} />
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        <div className="max-w-[760px] mx-auto px-7 md:px-12 mt-14 md:mt-20">
          {(page.note_title || page.note_text) && (
            <aside className="bg-accent-light rounded-[20px] px-6 md:px-8 py-6 md:py-7 mb-14">
              {page.note_title && (
                <h2 className="font-heading font-bold tracking-[-0.03em] text-[18px] md:text-[20px] text-ink mb-2">
                  {page.note_title}
                </h2>
              )}
              <RichText text={page.note_text} className="text-[14px] md:text-[15px] text-mid leading-[1.6] mb-3 last:mb-0" />
            </aside>
          )}

          <ServicePricing
            topicName={page.service_name}
            heading={page.pricing_heading || `What ${page.service_name} services cost`}
            intro={page.pricing_intro}
            auditPrice={auditPrice}
            monthlyPrice={monthlyPrice}
            features={page.pricing_features ?? []}
          />

          <CaseStudyCards studies={getCaseStudiesForService(page.slug)} />

          <ConsultantCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
