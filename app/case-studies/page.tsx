import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import CaseStudyCards from "@/components/CaseStudyCards";
import { CASE_STUDIES } from "@/lib/case-studies";
import { MATTHEW_SHARE_IMAGE, shareMeta } from "@/lib/share-images";

export const metadata = {
  title: "Digital marketing case studies | Compounding Wins",
  description:
    "Digital marketing case studies from Matthew Boyle: real client work across SEO, Google Maps, reviews & AI search, with what I did & why.",
  alternates: { canonical: "/case-studies" },
  ...shareMeta(MATTHEW_SHARE_IMAGE),
};

// Lists every case study in lib/case-studies.ts, so a new one appears here automatically.
export default function CaseStudiesPage() {
  return (
    <div className="bg-paper text-ink">
      <Navbar />
      <PageHero
        eyebrow="Case studies"
        title={<>Real clients, <em>real work</em></>}
        intro={<>A closer look at the businesses I&apos;ve helped, what I did for each one & why.</>}
      />
      <main className="max-w-[760px] mx-auto px-7 md:px-12 py-14 md:py-20">
        <CaseStudyCards studies={CASE_STUDIES} className="" />
      </main>
      <CtaBand
        title={<>Want to grow <em>your business</em>?</>}
        body={<>Tell me a bit about your business & what you&apos;d like to achieve. I reply within one working day.</>}
        href="/contact"
        label="Work with me"
      />
      <Footer />
    </div>
  );
}
