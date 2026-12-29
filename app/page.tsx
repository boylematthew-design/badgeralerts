import { createServerClient } from "@supabase/ssr";
import { HOMEPAGE_SHARE_IMAGE, shareMeta } from "@/lib/share-images";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import GoogleReviews from "@/components/GoogleReviews";
import CaseStudyCards from "@/components/CaseStudyCards";
import { CASE_STUDIES } from "@/lib/case-studies";
import { guidePath } from "@/lib/blog-guides";
import { jsonLd, professionalServiceSchema } from "@/lib/business-schema";

export const metadata = {
  title: "Digital marketing consultant in London | Compounding Wins",
  description:
    "Matthew Boyle is a London digital marketing consultant with over 20 years' experience in SEO, paid media and AI search, plus free guides and tools.",
  alternates: { canonical: "/" },
  ...shareMeta(HOMEPAGE_SHARE_IMAGE),
};

const LINKEDIN_URL = "https://www.linkedin.com/in/mattboyle3/";

// ── What I do — services teaser ─────────────────────────────────
const services = [
  {
    heading: "SEO & technical audits",
    body: "Technical fixes, content gaps, and the changes that actually move rankings.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m20 20-3.5-3.5" />
      </>
    ),
  },
  {
    heading: "Paid media",
    body: "Campaign strategy across Google, Meta, and Reddit Ads, built around your budget.",
    icon: (
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 5a4 4 0 0 0-7 3v3H6m0 0h9M6 11v4a3 3 0 0 1-2 3h13" />
    ),
  },
  {
    heading: "Content strategy",
    body: "Content plans based on what your customers are actually searching for.",
    icon: (
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 19 6.5 22l1.5-6 11-11 4 4-11 11-4-2z" />
    ),
  },
  {
    heading: "Website monitoring",
    body: "A free tool that scans your site and emails you alerts when something needs attention.",
    icon: (
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    ),
  },
];

export default async function Home() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll() } }
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  // All published guides are fetched (not just the 6 shown) so child guides can build their
  // /blog/{parent}/{child} address from their parent's slug.
  const { data: allGuides } = await supabase
    .from("guides")
    .select("id, title, slug, parent_id, description, tips(count)")
    .eq("site", "badgeralerts")
    .eq("published", true)
    .order("created_at", { ascending: false });
  const guides = allGuides?.slice(0, 6);

  return (
    <div className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(professionalServiceSchema())} />
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-[1120px] mx-auto px-7 md:px-12 pt-16 md:pt-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Left: copy + CTAs */}
            <div>
              <div className="text-[11px] font-medium tracking-[0.08em] text-muted uppercase mb-4">
                Digital Marketing Consultant
              </div>
              <h1 className="font-heading font-extrabold tracking-[-0.04em] text-[32px] sm:text-[44px] lg:text-[54px] leading-[1.06] text-ink mb-5">
                Grow your business with{" "}
                <em className="not-italic text-accent">marketing that works</em>
              </h1>
              <p className="text-[16px] md:text-[18px] text-mid leading-[1.6] mb-9 max-w-[460px]">
                I&apos;m Matthew Boyle — over 20 years in digital marketing. SEO, paid media,
                content strategy, and consulting, plus free guides and tools to help you do it
                yourself.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-light text-[14px] px-6 py-3 active:translate-y-px"
                >
                  Work with me
                </Link>
                <Link
                  href="/blog"
                  className="text-[14px] text-ink font-semibold px-6 py-3 rounded-[8px] border border-border-strong hover:border-ink transition-colors"
                >
                  Read the free guides
                </Link>
              </div>
            </div>

            {/* Right: photo */}
            <div className="flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[360px] border border-border rounded-[20px] p-3 bg-white">
                <Image
                  src="/matthew-boyle.png"
                  alt="Matthew Boyle"
                  width={480}
                  height={480}
                  priority
                  className="w-full aspect-square object-cover rounded-[14px]"
                />
              </div>
              <div className="w-full max-w-[360px] flex items-center justify-between mt-4">
                <div>
                  <p className="text-[14px] font-medium text-ink">Matthew Boyle</p>
                  <p className="text-[12.5px] text-muted">London, UK</p>
                </div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-accent-dark font-medium hover:underline underline-offset-2"
                >
                  View LinkedIn →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT I DO ─────────────────────────────────────────────── */}
      <section className="bg-ink text-paper">
      <div className="max-w-[1120px] mx-auto px-7 md:px-12 py-16 md:py-24">
        <div className="flex items-end justify-between gap-4 mb-3.5 flex-wrap">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.08em] text-muted-dark uppercase mb-3">
              What I do
            </div>
            <h2 className="font-heading font-extrabold tracking-[-0.04em] text-[32px] md:text-[40px] leading-[1.1] text-paper">
              Everything that grows{" "}
              <em className="not-italic text-lime">your business</em>
            </h2>
          </div>
          <Link
            href="/services"
            className="text-[14px] text-lime font-semibold hover:underline underline-offset-2 flex-shrink-0"
          >
            View all services →
          </Link>
        </div>
        <p className="text-[15px] md:text-[16px] text-muted-dark leading-[1.6] max-w-[520px] mb-12">
          From hands-on consulting to free tools you can use right now.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((item) => (
            <div
              key={item.heading}
              className="border border-line-dark rounded-[14px] px-6 py-7 hover:border-lime transition-colors"
            >
              <div className="w-9 h-9 rounded-[9px] bg-lime text-ink flex items-center justify-center mb-4">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-[15px] font-bold text-paper tracking-[-0.02em] mb-2">
                {item.heading}
              </h3>
              <p className="text-[13.5px] text-muted-dark leading-[1.6]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
      </section>

      {/* ── CASE STUDIES: proof straight after the services ───────────── */}
      <div className="max-w-[1120px] mx-auto px-7 md:px-12 pt-16 md:pt-24">
        <CaseStudyCards studies={CASE_STUDIES} className="" />
      </div>

      {/* ── GOOGLE REVIEWS (hidden until set up, see lib/google-reviews.ts) ── */}
      <GoogleReviews />

      {/* ── FREE GUIDES ───────────────────────────────────────────── */}
      {guides && guides.length > 0 && (
        <section className="max-w-[1120px] mx-auto px-7 md:px-12 py-16 md:py-24">
          <div className="flex items-end justify-between gap-4 mb-3.5 flex-wrap">
            <div>
              <div className="text-[11px] font-medium tracking-[0.08em] text-muted uppercase mb-3">
                Free guides
              </div>
              <h2 className="font-heading font-extrabold tracking-[-0.04em] text-[32px] md:text-[40px] leading-[1.1]">
                Practical tips,{" "}
                <em className="not-italic text-accent">no fluff</em>
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-[14px] text-accent-dark font-semibold hover:underline underline-offset-2 flex-shrink-0"
            >
              View all guides →
            </Link>
          </div>
          <p className="text-[15px] md:text-[16px] text-mid leading-[1.6] max-w-[520px] mb-12">
            In-depth guides, each made up of practical tips added regularly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guides.map((guide) => {
              const tipCount = (guide.tips as unknown as { count: number }[])?.[0]?.count ?? 0;
              return (
                <Link
                  key={guide.id}
                  href={guidePath(guide, allGuides ?? [])}
                  className="group block bg-white border border-border rounded-[16px] px-6 py-6 hover:border-accent transition-colors"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-heading font-bold tracking-[-0.03em] text-[18px] md:text-[20px] text-ink group-hover:text-accent-dark transition-colors">
                      {guide.title}
                    </h3>
                    <span className="text-[12px] text-muted flex-shrink-0">
                      {tipCount} tip{tipCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                  {guide.description && (
                    <p className="text-[13.5px] text-mid leading-[1.6] mt-2">
                      {guide.description}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <CtaBand
        title={<>Let&apos;s grow <em>your business</em></>}
        body={<>Tell me about your business and what you&apos;re trying to achieve.</>}
        href="/contact"
        label="Work with me"
      />

      <Footer />
    </div>
  );
}
