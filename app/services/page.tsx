import { createClient } from "@supabase/supabase-js";
import { MATTHEW_SHARE_IMAGE, shareMeta } from "@/lib/share-images";
import Link from "next/link";
import Closer from "@/components/site/Closer";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import CaseStudyCards from "@/components/CaseStudyCards";
import ServicePricing from "@/components/ServicePricing";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { CASE_STUDIES } from "@/lib/case-studies";
import { getSiteNav } from "@/lib/site-nav";

export const metadata = {
  title: "Digital marketing expert, agency & consultant services | Compounding Wins",
  description:
    "Hire a digital marketing expert & consultant. Strategy, advice & reporting from Matthew Boyle, from Google Maps marketing to a free 30-minute consultation.",
  alternates: { canonical: "/services" },
  ...shareMeta(MATTHEW_SHARE_IMAGE),
};

// Generic pricing rows that hold for every service. Each service page has its own detailed table.
const PRICING_FEATURES = [
  { label: "An in-depth audit of where you are now", audit: true, monthly: true },
  { label: "Clear recommendations on what to change & why", audit: true, monthly: true },
  { label: "A prioritised action plan", audit: true, monthly: true },
  { label: "A monthly report on what's working & what isn't", audit: false, monthly: true },
  { label: "Ongoing advice & new opportunities as they come up", audit: false, monthly: true },
  { label: "A monthly strategy call", audit: false, monthly: true },
];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function ServicesPage() {
  // Published service pages (RLS hides drafts from this public client), oldest first. Pages are
  // edited in /admin/services.
  const { data: pages } = await supabase
    .from("service_pages")
    .select("id, slug, service_name, summary")
    .order("created_at", { ascending: true });

  // Groups, order & short names come from lib/site-groups.ts; the descriptions from the database. A
  // new service page that isn't in a group yet still shows, under "More services".
  const { serviceGroups } = await getSiteNav();
  const bySlug = new Map((pages ?? []).map((page) => [page.slug, page]));
  const grouped = new Set(serviceGroups.flatMap((group) => group.items.map((item) => item.slug)));
  const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
  const groups = [
    ...serviceGroups.map((group) => ({
      heading: group.heading,
      items: group.items.map((item) => ({ href: item.href, name: item.name, text: bySlug.get(item.slug)?.summary ?? item.blurb })),
    })),
    {
      heading: "More services",
      items: (pages ?? [])
        .filter((page) => !grouped.has(page.slug))
        .map((page) => ({ href: `/services/${page.slug}`, name: capitalise(page.service_name), text: page.summary })),
    },
    {
      heading: "Advice, ads & content",
      items: [
        { href: "/consulting", name: "One-to-one consulting", text: "Strategy sessions or an extra pair of expert eyes on your marketing each month." },
        { href: "/contact", name: "Paid media", text: "Google, Meta & Reddit Ads. Tell me what you're running or want to run." },
        { href: "/contact", name: "Content strategy", text: "What to write or film, for whom & in what order. Tell me about your audience." },
        { href: "/signup", name: "Website monitoring", text: "Alerts by email when something on your website needs attention. Free account needed." },
      ],
    },
  ].filter((group) => group.items.length > 0);

  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="Expert marketing services, done properly"
          intro="I'm a digital marketing consultant with 20 years' hands-on experience, offering agency-quality services. Every service is available as a one-off audit or ongoing monthly support."
        />

        <div className="cols cols-services index-groups">
          {groups.map((group) => (
            <section key={group.heading}>
              <h2>{group.heading}</h2>
              <ul className="rows rows-stacked">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href}>{item.name}</Link>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {/* Free consultation. /book redirects to the booking tool (see next.config.ts). */}
      <section className="band band-tint" aria-labelledby="free-consultation">
        <div className="wrap">
          <h2 id="free-consultation">Free 30-minute consultation</h2>
          <p className="closer-text">
            Book a free 30-minute call with me on Google Meet and we can chat about anything: your
            website, rankings, ads, AI search or simply where to start. No hard sell, just practical advice.
          </p>
          <a href="/book" target="_blank" rel="noopener noreferrer" className="site-btn">Book a free call</a>
        </div>
      </section>

      <div className="wrap band">
        <div className="article">
          <ServicePricing
            heading="What my services cost"
            intro="Every service comes in two fixed-price options, so you know the cost up front: a one-off audit, or ongoing monthly support. Each service page lists exactly what's included for that service."
            auditPrice={GUIDE_PRICES.audit}
            monthlyPrice={GUIDE_PRICES.monthly}
            features={PRICING_FEATURES}
          />
          <CaseStudyCards studies={CASE_STUDIES} />
        </div>
      </div>

      <Closer
        title="Not sure which service you need?"
        body="Tell me a bit about your business and I'll point you in the right direction. I reply within one working day."
        href="/contact"
        label="Work with me"
      />
    </Page>
  );
}
