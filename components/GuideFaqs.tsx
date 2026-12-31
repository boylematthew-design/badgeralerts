import type { Faq, FaqBlock } from "@/lib/guide-faqs";

// Questions & answers, always open so people, search engines & AI tools can read every one.
// FAQPage structured data is added for the same reason.

function blockToText(block: FaqBlock) {
  return block.type === "p" ? block.text : `${block.heading} ${block.items.join("; ")}.`;
}

export default function GuideFaqs({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer.map(blockToText).join(" ") },
    })),
  };

  return (
    <section aria-labelledby="faqs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <h2 id="faqs">{heading}</h2>
      <div className="qa">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            {faq.answer.map((block, i) =>
              block.type === "p" ? (
                <p key={i}>{block.text}</p>
              ) : (
                <div key={i} className="prose-text">
                  <p>{block.heading}</p>
                  <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
