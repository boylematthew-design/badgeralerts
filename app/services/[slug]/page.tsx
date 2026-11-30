import { createClient } from "@supabase/supabase-js";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultantCTA from "@/components/ConsultantCTA";
import PageHero, { heroLinkClass } from "@/components/PageHero";
import GuidePricing from "@/components/GuidePricing";
import WhoWeAre from "@/components/WhoWeAre";
import GuideFaqs from "@/components/GuideFaqs";
import CaseStudies from "@/components/CaseStudies";
import { WhatWeDo, HowWeWork } from "@/components/ServiceProcess";
import { getGuideHeadings } from "@/lib/guide-headings";
import { getGuideFaqHeading, getGuideFaqs } from "@/lib/guide-faqs";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { getServiceForGuide } from "@/lib/services";
import { getCaseStudiesForService } from "@/lib/case-studies";
import { getServiceProcess } from "@/lib/service-process";
import { getServiceCallTopics } from "@/lib/service-call-topics";
import BookACall from "@/components/BookACall";
import { guidePath } from "@/lib/blog-guides";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Services pages are derived from published guides, so find the guide whose service slug matches.
// When a guide's slug is changed in the admin, the old one is kept in previous_slugs (see
// app/admin/blog/[id]/edit/page.tsx), so an old services address permanently redirects to the
// current one, just like the blog pages do. No redirect list to maintain by hand.
async function findService(serviceSlug: string) {
  const { data: guides } = await supabase
    .from("guides")
    .select("id, slug, parent_id, title, topic_name, previous_slugs")
    .eq("site", "badgeralerts")
    .eq("published", true);

  const guide = (guides ?? []).find((g) => getServiceForGuide(g).slug === serviceSlug);
  if (!guide) {
    const moved = (guides ?? []).find((g) =>
      ((g.previous_slugs as string[] | null) ?? []).some(
        (old) => getServiceForGuide({ ...g, slug: old }).slug === serviceSlug
      )
    );
    // The destination is always built from our own guide data, never from the request, so this
    // can't be used as an open redirect.
    if (moved) permanentRedirect(`/services/${getServiceForGuide(moved).slug}`);
    return null;
  }
  return { guide, service: getServiceForGuide(guide), guidePath: guidePath(guide, guides ?? []) };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = await findService(slug);
  if (!found) return { title: "Service not found | Compounding Wins" };
  const { service } = found;
  // Meta titles are sentence case, so build from the mid-sentence name ("technical SEO")
  // rather than the Title Case one, capitalising just the first letter.
  const name = service.name.charAt(0).toUpperCase() + service.name.slice(1);

  return {
    title: `${name} expert, agency & consultant services | Compounding Wins`,
    description: `Hire a ${service.name} expert and consultant. Agency-quality ${service.name} services from Matthew Boyle: a one-off audit for ${GUIDE_PRICES.audit} or hands-on monthly support for ${GUIDE_PRICES.monthly}.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = await findService(slug);
  if (!found) notFound();
  const { guide, service } = found;

  const headings = getGuideHeadings(guide.slug, service.name);
  const serviceProcess = getServiceProcess(guide.slug, service.name);

  return (
    <div className="bg-paper text-ink">
      <Navbar />
      <PageHero
        eyebrow="Service"
        title={<>{service.title} expert, agency and consultant services</>}
        before={<Link href="/services" className={heroLinkClass}>← All services</Link>}
        intro={
          <div className="space-y-4">
            <p>
              Looking to hire a {service.name} expert? I&apos;m Matthew Boyle, a {service.name} consultant
              offering agency-quality {service.name} services without the agency overheads.{" "}
              {service.pitch}
            </p>
            <p>
              Prefer to do it yourself? My free{" "}
              <Link
                href={found.guidePath}
                className="text-lime underline underline-offset-2 hover:opacity-80"
              >
                {service.name} guide
              </Link>{" "}
              walks through the same techniques I use with clients, tip by tip.
            </p>
          </div>
        }
      />
      <main className="max-w-[760px] mx-auto px-7 md:px-12 py-14 md:py-20">
        <WhatWeDo process={serviceProcess} />

        <WhoWeAre slug={guide.slug} />

        <HowWeWork process={serviceProcess} />

        <BookACall serviceName={service.name} topics={getServiceCallTopics(guide.slug, service.name)} />

        <GuidePricing slug={guide.slug} topicName={service.name} heading={headings.pricing} />

        <CaseStudies studies={getCaseStudiesForService(service.slug)} />

        <GuideFaqs heading={getGuideFaqHeading(guide.slug)} faqs={getGuideFaqs(guide.slug)} />

        <ConsultantCTA />
      </main>
      <Footer />
    </div>
  );
}
