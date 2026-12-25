import Link from "next/link";
import RichText from "@/components/RichText";
import type { PricingFeature } from "@/lib/service-pages";

// Pricing table on a service page, where everything (heading, intro, prices, rows) is edited per
// page in /admin/services. The /services list page shows a generic version with no topicName.

// Ticks and dashes are real text characters (not SVG icons), each paired with a hidden
// "Included" / "Not included" word, so search engines, AI tools, screen readers and
// copy-paste all get the meaning — not just people looking at the screen.
function Tick() {
  return (
    <span className="block text-center text-accent-dark text-[18px] font-medium leading-none">
      ✓<span className="sr-only"> Included</span>
    </span>
  );
}

function Cross() {
  return (
    <span className="block text-center text-muted text-[18px] leading-none">
      ✗<span className="sr-only"> Not included</span>
    </span>
  );
}

export default function ServicePricing({
  topicName,
  heading,
  intro,
  auditPrice,
  monthlyPrice,
  features,
}: {
  topicName?: string;
  heading: string;
  intro: string | null;
  auditPrice: string;
  monthlyPrice: string;
  features: PricingFeature[];
}) {
  return (
    <section id="pricing" className="mb-12 scroll-mt-[96px]">
      <h2 className="font-heading font-bold tracking-[-0.03em] text-[22px] md:text-[26px] text-ink mb-3">
        {heading}
      </h2>
      <div className="mb-6">
        <RichText text={intro} className="text-[14px] md:text-[15px] text-mid leading-[1.6] mb-3 last:mb-0" />
      </div>

      <div className="border border-border rounded-[20px] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="px-4 md:px-6 py-4 text-[11px] font-medium tracking-[0.08em] text-muted uppercase align-bottom">
                What&apos;s included
              </th>
              <th scope="col" className="px-2 md:px-6 py-4 text-center align-bottom w-[90px] md:w-[150px]">
                <span className="block text-[12px] md:text-[13px] font-medium text-ink">One-off audit</span>
                <span className="block font-heading font-bold tracking-[-0.03em] text-[20px] md:text-[26px] text-ink mt-1">{auditPrice}</span>
              </th>
              <th scope="col" className="px-2 md:px-6 py-4 text-center align-bottom w-[90px] md:w-[150px]">
                <span className="block text-[12px] md:text-[13px] font-medium text-ink">Monthly service</span>
                <span className="block font-heading font-bold tracking-[-0.03em] text-[20px] md:text-[26px] text-ink mt-1">{monthlyPrice}</span>
                <span className="block text-[11px] text-muted">per month</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature) => (
              <tr key={feature.label} className="border-b border-border last:border-b-0">
                <th scope="row" className="px-4 md:px-6 py-3 text-[13px] md:text-[14px] text-mid leading-[1.4]">
                  {feature.label}
                </th>
                <td className="px-2 md:px-6 py-3">{feature.audit ? <Tick /> : <Cross />}</td>
                <td className="px-2 md:px-6 py-3">{feature.monthly ? <Tick /> : <Cross />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
        <Link
          href="/contact"
          className="btn-light inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] md:text-[15px]"
        >
          {/* one span so flex doesn't collapse the spaces around {topicName} */}
          <span>{topicName ? `Get your ${topicName} quote` : "Get a quote"} &rarr;</span>
        </Link>
        <span className="text-[13px] text-muted text-center sm:text-left">
          No obligation &middot; just tell me what you need
        </span>
      </div>
    </section>
  );
}
