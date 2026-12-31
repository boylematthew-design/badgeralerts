import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";

export const metadata = {
  title: "Terms of service | Compounding Wins",
  // Kept out of search results; links on the page are still followed.
  robots: { index: false, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead title="Terms of Service" intro="Last updated: 31 December 2026" />
        <div className="article prose-text">
          <section>
            <h2>1. Acceptance of terms</h2>
            <p>By creating an account and using Compounding Wins (&ldquo;the Service&rdquo;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.</p>
          </section>
          <section>
            <h2>2. Description of service</h2>
            <p>Compounding Wins is a digital marketing monitoring service that delivers scheduled alerts and insights about your website&apos;s digital presence, including SEO, social media, competitor activity, content strategy, and paid media performance. Alerts are curated and delivered by email on a schedule determined by Compounding Wins.</p>
          </section>
          <section>
            <h2>3. Account registration</h2>
            <p>To use Compounding Wins, you must:</p>
            <ul>
              <li>Provide accurate and complete information when creating your account</li>
              <li>Verify your email address</li>
              <li>Keep your login credentials secure and confidential</li>
              <li>Notify me immediately of any unauthorised access to your account</li>
            </ul>
            <p>You are responsible for all activity that occurs under your account.</p>
          </section>
          <section>
            <h2>4. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Service for any unlawful purpose</li>
              <li>Attempt to gain unauthorised access to any part of the Service</li>
              <li>Share your account credentials with third parties</li>
              <li>Use automated tools to access or scrape the Service</li>
              <li>Misrepresent your identity or website when registering</li>
            </ul>
          </section>
          <section>
            <h2>5. Intellectual property</h2>
            <p>All content, alerts, insights, and materials provided through Compounding Wins are the intellectual property of Compounding Wins. You may not reproduce, distribute, or commercially exploit any content from the Service without my written permission.</p>
          </section>
          <section>
            <h2>6. Disclaimer of warranties</h2>
            <p>Compounding Wins provides alerts and insights for informational purposes only. I do not guarantee specific results or outcomes from acting on any alert. The Service is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied.</p>
          </section>
          <section>
            <h2>7. Limitation of liability</h2>
            <p>To the fullest extent permitted by law, Compounding Wins shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Service, including but not limited to loss of revenue, data, or business opportunities.</p>
          </section>
          <section>
            <h2>8. Account termination</h2>
            <p>You may delete your account at any time from your dashboard settings. I reserve the right to suspend or terminate accounts that violate these terms or are used in a manner that could harm the Service or other users.</p>
          </section>
          <section>
            <h2>9. Changes to these terms</h2>
            <p>I may update these Terms of Service from time to time. I will notify you of significant changes by email. Continued use of the Service after changes are posted constitutes your acceptance of the updated terms.</p>
          </section>
          <section>
            <h2>10. Governing law</h2>
            <p>These terms are governed by the laws of England and Wales. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
          </section>
          <section>
            <h2>11. Contact me</h2>
            <p>If you have any questions about these Terms of Service, please contact me at <strong>hello@compoundingwins.com</strong>.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
