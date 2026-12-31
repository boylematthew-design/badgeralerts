import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";

export const metadata = {
  title: "Privacy policy | Compounding Wins",
  // Kept out of search results; links on the page are still followed.
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead title="Privacy Policy" intro="Last updated: 31 December 2026" />
        <div className="article prose-text">
          <section>
            <h2>1. Who I am</h2>
            <p>Compounding Wins is a digital marketing monitoring service operated by Compounding Wins (&ldquo;I&rdquo;, &ldquo;me&rdquo;, &ldquo;my&rdquo;). I provide automated alerts about your website&apos;s digital performance, SEO, social media, and more. My website is <strong>compoundingwins.com</strong>.</p>
          </section>
          <section>
            <h2>2. What data I collect</h2>
            <p>When you create an account, I collect:</p>
            <ul>
              <li>Your full name</li>
              <li>Your email address</li>
              <li>Your website URL</li>
              <li>Your password (stored as a secure, one-way hash, so I never see your actual password)</li>
            </ul>
            <p>I do not collect payment information, credit card details, or sensitive personal data.</p>
          </section>
          <section>
            <h2>3. How I use your data</h2>
            <p>I use your data to:</p>
            <ul>
              <li>Create and manage your Compounding Wins account</li>
              <li>Send you scheduled marketing alerts and notifications by email</li>
              <li>Personalise alert content with your name and website details</li>
              <li>Communicate important service updates</li>
            </ul>
            <p>I do not sell, rent, or share your personal data with third parties for marketing purposes.</p>
          </section>
          <section>
            <h2>4. How I store your data</h2>
            <p>Your account data is stored securely using <strong>Supabase</strong>, a managed database platform with industry-standard encryption at rest and in transit. Email notifications are delivered via <strong>Resend</strong>, a transactional email service.</p>
          </section>
          <section>
            <h2>5. Email communications</h2>
            <p>By creating an account, you agree to receive scheduled alert emails from Compounding Wins. You can unsubscribe at any time by clicking the unsubscribe link in any email, or by visiting your account settings. Unsubscribing will stop all alert emails but you may still receive essential account notifications.</p>
          </section>
          <section>
            <h2>6. Your rights</h2>
            <p>Under GDPR and applicable data protection law, you have the right to:</p>
            <ul>
              <li>Access the personal data I hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and personal data</li>
              <li>Withdraw consent to email communications at any time</li>
            </ul>
            <p>You can delete your account at any time from your dashboard settings. This will permanently remove your data from my systems.</p>
          </section>
          <section>
            <h2>7. Cookies</h2>
            <p>I use essential cookies to keep you logged in to your account. I do not use tracking or advertising cookies.</p>
          </section>
          <section>
            <h2>8. Changes to this policy</h2>
            <p>I may update this Privacy Policy from time to time. Any significant changes will be communicated by email. Continued use of the service after changes constitutes acceptance of the updated policy.</p>
          </section>
          <section>
            <h2>9. Contact me</h2>
            <p>If you have any questions about this Privacy Policy or how I handle your data, please contact me at <strong>hello@compoundingwins.com</strong>.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
