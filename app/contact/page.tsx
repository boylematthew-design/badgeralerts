import ContactForm from "@/components/site/ContactForm";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import { jsonLd, professionalServiceSchema } from "@/lib/business-schema";
import { BUSINESS_PHONE } from "@/lib/footer-links";

export const metadata = {
  title: "Contact Compounding Wins: Book a free marketing call",
  description:
    "Get in touch about SEO, local SEO, paid media or AI search. Book a free 30-minute call or send a message, and I'll reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(professionalServiceSchema())} />
      <div className="wrap band">
        <PageHead title="Get in touch" intro="Have a project in mind, or a question? I'd love to hear from you." />
        <div className="cols cols-contact">
          <section aria-labelledby="message">
            <h2 id="message">Send me a message</h2>
            <ContactForm />
          </section>
          <section aria-labelledby="call">
            <h2 id="call">Book a free call</h2>
            <p>Prefer to talk? Pick a time for a free 30-minute call on Google Meet.</p>
            {/* /book redirects to the booking tool (see next.config.ts) */}
            <a href="/book" target="_blank" rel="noopener noreferrer" className="site-btn">Book a call</a>
            <dl className="details">
              <div><dt>Call me</dt><dd><a href={BUSINESS_PHONE.href}>{BUSINESS_PHONE.display}</a></dd></div>
              <div><dt>Email</dt><dd>hello@compoundingwins.com</dd></div>
              <div><dt>Response time</dt><dd>I reply within one working day.</dd></div>
              <div><dt>Based in</dt><dd>London, United Kingdom</dd></div>
            </dl>
          </section>
        </div>
      </div>
    </Page>
  );
}
