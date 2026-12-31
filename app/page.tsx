import { createServerClient } from "@supabase/ssr";
import { HOMEPAGE_SHARE_IMAGE, shareMeta } from "@/lib/share-images";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleReviews from "@/components/GoogleReviews";
import ContactForm from "@/components/site/ContactForm";
import SectionHead from "@/components/site/SectionHead";
import { siteClass } from "@/components/site/fonts";
import { BUSINESS_PHONE } from "@/lib/footer-links";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { HOMEPAGE_FEATURED_GUIDE, HOMEPAGE_GUIDES } from "@/lib/site-groups";
import { getSiteNav } from "@/lib/site-nav";
import { TOOLS } from "@/lib/tools";
import { jsonLd, professionalServiceSchema } from "@/lib/business-schema";

export const metadata = {
  title: "Digital marketing consultant in London | Compounding Wins",
  description:
    "Matthew Boyle is a London digital marketing consultant with over 20 years' experience in SEO, paid media and AI search, plus free guides and tools.",
  alternates: { canonical: "/" },
  ...shareMeta(HOMEPAGE_SHARE_IMAGE),
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });

const tipLabel = (count = 0) => `${count} tip${count === 1 ? "" : "s"}`;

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

  // Which guides show here, & every short name, is set in lib/site-groups.ts.
  const { guideGroups, serviceGroups, guideCount } = await getSiteNav();
  const guides = guideGroups.flatMap((group) => group.items);
  const featured = guides.find((g) => g.slug === HOMEPAGE_FEATURED_GUIDE.slug);
  const moreGuides = HOMEPAGE_GUIDES.flatMap((slug) => guides.find((g) => g.slug === slug) ?? []);

  return (
    <div className={siteClass}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(professionalServiceSchema())} />
      <Navbar />
      <main>
        <section className="wrap hero">
          <div>
            <h1>Digital marketing consultant in London</h1>
            <p className="hero-intro">
              I’m Matthew Boyle. I help businesses get found on Google, on Google Maps & in AI answers like
              ChatGPT. You work with me directly, & I write up what I learn in free guides.
            </p>
            <div className="hero-actions">
              <Link href="#contact" className="site-btn">Work with me</Link>
              <Link href="/blog" className="tap">Read the guides</Link>
            </div>
          </div>
          <div className="hero-photo">
            <svg viewBox="0 0 390 340" aria-hidden="true">
              <path fill="var(--color-ink)" d="M242 262h28v78h-28zM282 206h28v134h-28zM322 124h28v216h-28z" />
              <path fill="var(--color-accent)" d="M362 0h28v340h-28z" />
            </svg>
            <div className="hero-ring">
              <div className="hero-crop">
                <Image src="/matthew-boyle.png" alt="Matthew Boyle" width={1686} height={1244} sizes="605px" priority />
              </div>
            </div>
          </div>
        </section>

        <section className="band band-tint" aria-labelledby="guides">
          <div className="wrap">
            <SectionHead title="Guides" id="guides" link={{ href: "/blog", label: `All ${guideCount} guides` }} />
            <div className="cols cols-guides">
              {featured && (
                <article className="lead-guide">
                  {featured.updatedAt && (
                    <p className="soft" style={{ margin: 0 }}>
                      Updated <time dateTime={featured.updatedAt.slice(0, 10)}>{formatDate(featured.updatedAt)}</time>
                    </p>
                  )}
                  <h3><Link href={featured.href}>{featured.name}</Link></h3>
                  <p>{tipLabel(featured.tips)} {HOMEPAGE_FEATURED_GUIDE.blurb}</p>
                  <Link href={featured.href} className="tap">{HOMEPAGE_FEATURED_GUIDE.linkLabel}</Link>
                </article>
              )}
              <ul className="rows">
                {moreGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={guide.href}>{guide.name}</Link>
                    <span>{tipLabel(guide.tips)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="case-studies">
          <div className="wrap">
            <SectionHead title="Case studies" id="case-studies" link={{ href: "/case-studies", label: "All case studies" }} />
            <div className="cols cols-cases">
              <article className="lead-case">
                <h3>How a new art hanging business reached the top of Google Maps</h3>
                <p>
                  Gallows Pole hangs art & mirrors in homes & galleries across London. It launched in October 2024. I
                  built a page for each job people search for, published prices, matched up its directory listings &
                  helped it ask every customer for a review.
                </p>
                <ul className="results">
                  <li>Top local result for “art hanging in London”</li>
                  <li>5.0 Google rating</li>
                  <li>ChatGPT’s first recommendation</li>
                </ul>
                <Link href="/case-studies/gallows-pole" className="tap">Read the Gallows Pole case study</Link>
              </article>
              <div className="grid content-start gap-[26px]">
                <article>
                  <h3>Museum Standard</h3>
                  <p>SEO advice for a museum installation company: keywords, page layout & building up reviews.</p>
                  <Link href="/case-studies/museum-standard" className="tap">Read the Museum Standard case study</Link>
                </article>
                <article>
                  <h3>GoingOn</h3>
                  <p>Ongoing advice for a new events site on indexing, overlapping pages & getting events into AI answers.</p>
                  <Link href="/case-studies/goingon" className="tap">Read the GoingOn case study</Link>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Hidden until set up, see lib/google-reviews.ts */}
        <GoogleReviews />

        <section className="band band-line" aria-labelledby="services">
          <div className="wrap">
            <SectionHead title="Services" id="services" link={{ href: "/services", label: "Services in detail" }} />
            <div className="cols cols-services">
              {serviceGroups.map((group) => (
                <div key={group.heading}>
                  <h3>{group.heading}</h3>
                  <ul className="rows rows-stacked">
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link href={service.href}>{service.name}</Link>
                        <span>{service.blurb}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <table className="prices">
              <caption className="sr-only">Prices</caption>
              <tbody>
                <tr>
                  <th scope="row">One-off audit</th>
                  <td className="price">{GUIDE_PRICES.audit}</td>
                  <td>An in-depth audit, what to change & why, & a plan in priority order.</td>
                </tr>
                <tr>
                  <th scope="row">Monthly service</th>
                  <td className="price">{GUIDE_PRICES.monthly} a month</td>
                  <td>The audit, plus a monthly report, ongoing advice & a strategy call.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="band band-tint" aria-labelledby="tools">
          <div className="wrap">
            <SectionHead title="Free tools" id="tools" link={{ href: "/tools", label: "All tools" }} />
            <ul className="tool-list">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="tap">{tool.shortName}</Link>
                  <p>{tool.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="band">
          <div className="wrap cols cols-about">
            <section aria-labelledby="about">
              <SectionHead title="About me" id="about" />
              <p>
                I run Compounding Wins from London. I work on SEO, paid media & AI search for small businesses, shops &
                trades, & I mentor through Digital Boost.
              </p>
              <p>
                Clients deal with me, not an account manager. I’ll look at your site, tell you what’s holding it back &
                give you a straight answer on what will make a difference.
              </p>
              <p>Much of what I’d tell a client is in the free guides, so you can do it yourself if you’d rather.</p>
              <Link href="/about" className="tap">More about me</Link>
            </section>
            <section aria-labelledby="contact">
              <SectionHead title="Contact" id="contact" />
              <p>
                I reply within one working day. If you’d rather talk,{" "}
                <a href="/book" target="_blank" rel="noopener noreferrer">book a free 30-minute call</a> or ring{" "}
                <a href={BUSINESS_PHONE.href} className="whitespace-nowrap">{BUSINESS_PHONE.display}</a>.
              </p>
              <ContactForm />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
