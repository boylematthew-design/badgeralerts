import Image from "next/image";
import Link from "next/link";
import Closer from "@/components/site/Closer";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import CaseStudyCards from "@/components/CaseStudyCards";
import { CASE_STUDIES } from "@/lib/case-studies";

export const metadata = {
  title: "About Matthew Boyle and Compounding Wins",
  description:
    "I'm Matthew Boyle, a London digital marketing consultant with 20 years' experience in SEO, local SEO, AI search and paid media.",
  alternates: { canonical: "/about" },
};

const specialisms = [
  "Local SEO and Google Maps marketing",
  "Technical SEO and ecommerce SEO",
  "AI search (AIO and GEO), so ChatGPT, Gemini and Google's AI Overviews recommend you",
  "Reddit, YouTube, TikTok, Instagram and X",
  "Amazon and Airbnb listing optimisation",
  "Paid media across Google, Meta and Reddit Ads",
];

export default function AboutPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="Small wins that compound"
          intro="I'm Matthew Boyle & I run Compounding Wins, a digital marketing agency in London. I help businesses get found online and turn that visibility into leads and sales."
        />
        <div className="article">
          <Image src="/matthew-boyle.png" alt="Photo of Matthew Boyle" width={1686} height={1244} sizes="180px" priority className="portrait" />
          <p>I&apos;ve spent 20 years working in digital marketing: running campaigns, auditing websites and helping businesses improve their online presence. Over that time, you develop a sharp eye. I can look at a website and quickly spot what&apos;s holding it back, whether that&apos;s a technical SEO issue, a content gap or a competitor quietly picking up ground.</p>
          <p>I started Compounding Wins to give small and growing businesses the kind of expertise that usually only comes with a big agency budget. You work with me directly, and you get straight answers about what will actually make a difference.</p>
          <p>The name comes from how good marketing really works. It&apos;s rarely one big break. It&apos;s a better Google profile, a few more reviews, a page that finally ranks and a listing that gets recommended by AI, each building on the last until the results add up.</p>
          <p><Link href="/author/matthew-boyle">My experience by topic</Link></p>

          <h2>How I can help</h2>
          <div className="prose-text">
            <p>Every service comes in two fixed-price options, so you know the cost up front:</p>
            <ul>
              <li>
                <strong>A one-off audit for {GUIDE_PRICES.audit}.</strong> I review where you are now and give you a clear document of recommendations that you or your team can put into action.
              </li>
              <li>
                <strong>Monthly support for {GUIDE_PRICES.monthly} a month.</strong>{" "}
                I&apos;m hands-on with the day-to-day work, and we have regular check-ins to review progress.
              </li>
            </ul>
            <p>I also offer <Link href="/consulting">one-to-one consulting</Link> if you&apos;d rather talk a problem through. My specialisms include:</p>
            <ul>{specialisms.map((s) => <li key={s}>{s}</li>)}</ul>
            <p>See all <Link href="/services">services</Link>.</p>
          </div>

          {/* Case studies: proof right after what I offer */}
          <CaseStudyCards studies={CASE_STUDIES} />

          <h2>Free guides and tools</h2>
          <p>Not ready to hire anyone? Everything I know goes into the free guides and tools on this site, so you can do a lot of it yourself. The guides are practical, plain-English tips written from hands-on work, and the tools handle the fiddly jobs for you.</p>
          <ul className="rows rows-stacked">
            <li><Link href="/blog">Free guides</Link><span>Tips on SEO, Google Maps, social platforms and AI search</span></li>
            <li><Link href="/tools">Free tools</Link><span>From a schema generator to a website checker</span></li>
            <li><Link href="/consulting">Consulting</Link><span>One-to-one advice when you want a second opinion</span></li>
          </ul>
        </div>
      </div>
      <Closer
        title="Let's talk about your business"
        body="Book a free 30-minute call or send a message, and I'll reply within one working day."
        href="/contact"
        label="Work with me"
      />
    </Page>
  );
}
