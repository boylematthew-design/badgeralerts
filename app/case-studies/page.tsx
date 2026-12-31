import Closer from "@/components/site/Closer";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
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
    <Page>
      <div className="wrap band">
        <PageHead
          title="Real clients, real work"
          intro="A closer look at the businesses I've helped, what I did for each one & why."
        />
        <CaseStudyCards studies={CASE_STUDIES} />
      </div>
      <Closer
        title="Want to grow your business?"
        body="Tell me a bit about your business & what you'd like to achieve. I reply within one working day."
        href="/contact"
        label="Work with me"
      />
    </Page>
  );
}
