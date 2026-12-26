import { createClient } from "@supabase/supabase-js";
import { MATTHEW_SHARE_IMAGE, shareMeta } from "@/lib/share-images";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import CaseStudyCards from "@/components/CaseStudyCards";
import ServicePricing from "@/components/ServicePricing";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { CASE_STUDIES } from "@/lib/case-studies";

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

  return (
    <div className="bg-paper text-ink">
      <Navbar />
      <PageHero
        eyebrow="Services"
        title={<>Expert marketing services,{" "} <em>done properly</em></>}
        intro={<>Over 20 years of hands-on experience as a digital marketing expert and consultant, offered as agency-quality services. Every service is available as a one-off audit or ongoing monthly support.</>}
      />
      <main className="max-w-[760px] mx-auto px-7 md:px-12 py-14 md:py-20">

        {/* Free consultation. /book redirects to the booking tool (see next.config.ts). */}
        <section
          aria-labelledby="free-consultation"
          className="border border-accent-dark/40 rounded-[20px] px-7 md:px-8 py-7 md:py-8 mb-10 md:mb-12"
        >
          <h2
            id="free-consultation"
            className="font-heading font-bold tracking-[-0.03em] text-[20px] md:text-[24px] text-ink mb-2"
          >
            Free 30-minute consultation
          </h2>
          <p className="text-[14px] md:text-[15px] text-mid leading-[1.6] mb-5 max-w-[560px]">
            Book a free 30-minute call with me on Google Meet and we can chat about anything: your
            website, rankings, ads, AI search or simply where to start. No hard sell, just practical advice.
          </p>
          <a
            href="/book"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light inline-block text-[15px] px-6 py-3 active:translate-y-px"
          >
            Book a free call
          </a>
        </section>

        {!pages || pages.length === 0 ? (
          <div className="border border-border rounded-[20px] px-8 py-12 text-center mb-16 md:mb-20">
            <p className="text-[15px] text-mid">
              New service pages are on the way. In the meantime, book a free call above or get in touch.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-16 md:mb-20">
            {pages.map((page) => {
              return (
                <Link
                  key={page.id}
                  href={`/services/${page.slug}`}
                  className="group block border border-border rounded-[20px] px-7 md:px-8 py-6 hover:border-accent-dark/40 transition-colors"
                >
                  <h2 className="font-heading font-bold tracking-[-0.03em] text-[20px] md:text-[24px] text-ink group-hover:text-accent-dark transition-colors">
                    {page.service_name.charAt(0).toUpperCase() + page.service_name.slice(1)} services
                  </h2>
                  {page.summary && (
                    <p className="text-[14px] md:text-[15px] text-mid leading-[1.6] mt-2 max-w-[560px]">
                      {page.summary}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        )}

        <ServicePricing
          heading="What my services cost"
          intro="Every service comes in two fixed-price options, so you know the cost up front: a one-off audit, or ongoing monthly support. Each service page lists exactly what's included for that service."
          auditPrice={GUIDE_PRICES.audit}
          monthlyPrice={GUIDE_PRICES.monthly}
          features={PRICING_FEATURES}
        />

        <CaseStudyCards studies={CASE_STUDIES} className="" />
      </main>
      <CtaBand
        title={<>Not sure which service you need?</>}
        body={<>Tell me a bit about your business and I&apos;ll point you in the right direction. I reply within one working day.</>}
        href="/contact"
        label="Work with me"
      />
      <Footer />
    </div>
  );
}
