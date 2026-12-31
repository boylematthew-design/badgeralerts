import type { ReactNode } from "react";
import Closer from "@/components/site/Closer";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import GuideFaqs from "@/components/GuideFaqs";
import type { Faq } from "@/lib/guide-faqs";
import { getTool } from "@/lib/tools";
import { BASE_URL, FOUNDER_ID, ORGANIZATION_ID } from "@/lib/business-schema";

// Shared landing page for every free tool: a short intro, the tool itself, how to use it, FAQs
// with FAQPage schema, and a closing call to action. Each tool page only supplies its own copy.
// (Guides link to tools through the "Free tool" cards under tips, see lib/tool-tips.ts.)
export default function ToolLayout({
  slug,
  title,
  intro,
  children,
  steps,
  faqs,
  privacyNote = "Everything runs in your browser. Nothing you enter or upload is sent to my servers.",
}: {
  slug: string;
  title: ReactNode;
  intro: ReactNode;
  children: ReactNode;
  steps: { title: string; body: string }[];
  faqs: Faq[];
  privacyNote?: string | null;
}) {
  const tool = getTool(slug);

  const appSchema = tool && {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${BASE_URL}/tools/${slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (runs in your web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    creator: { "@id": FOUNDER_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };

  return (
    <Page>
      {appSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, "\\u003c") }}
        />
      )}
      <div className="wrap band">
        <PageHead title={title} intro={<p>{intro}</p>} crumbs={[{ href: "/tools", label: "Free tools" }]} />
        {privacyNote && <p className="soft">{privacyNote}</p>}

        <div className="tool">{children}</div>

        <div className="article">
          <section aria-labelledby="how-to-use">
            <h2 id="how-to-use">How to use it</h2>
            <ol className="steps">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {faqs.length > 0 && <GuideFaqs heading="Questions about this tool" faqs={faqs} />}
        </div>
      </div>
      <Closer
        title="Want this done for you?"
        body="I help businesses put these tips into practice and grow from search, maps and AI answers."
        href="/contact"
        label="Work with me"
      />
    </Page>
  );
}

// Simple answers for the FAQ list: one paragraph each.
export function faq(question: string, ...paragraphs: string[]): Faq {
  return { question, answer: paragraphs.map((text) => ({ type: "p" as const, text })) };
}
