import Link from "next/link";
import RichText from "@/components/RichText";
import type { PricingFeature } from "@/lib/service-pages";

// Pricing table on a service page, where everything (heading, intro, prices, rows) is edited per
// page in /admin/services. The /services list page shows a generic version with no topicName.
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
    <section id="pricing">
      <h2>{heading}</h2>
      <RichText text={intro} />
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">What&apos;s included</th>
            <th scope="col">One-off audit <span>{auditPrice}</span></th>
            <th scope="col">Monthly service <span>{monthlyPrice}</span> per month</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.label}>
              <th scope="row">{feature.label}</th>
              {[feature.audit, feature.monthly].map((included, i) => (
                <td key={i} className={included ? "included" : undefined}>{included ? "Included" : "Not included"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Link href="/contact" className="site-btn">{topicName ? `Get your ${topicName} quote` : "Get a quote"}</Link>
      <p className="soft price-note">No obligation, just tell me what you need.</p>
    </section>
  );
}
