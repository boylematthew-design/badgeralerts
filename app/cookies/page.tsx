import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";

export const metadata = {
  title: "Cookie policy | Compounding Wins",
  // Kept out of search results; links on the page are still followed.
  robots: { index: false, follow: true },
};

export default function CookiePolicyPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead title="Cookie Policy" intro="Last updated: 31 December 2026" />
        <div className="article prose-text">
          <section>
            <h2>What are cookies?</h2>
            <p>Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work, improve performance, and provide information to website owners. This policy explains how Compounding Wins uses cookies in line with the UK Privacy and Electronic Communications Regulations (PECR) and the UK General Data Protection Regulation (UK GDPR).</p>
          </section>
          <section>
            <h2>Who I am</h2>
            <p>Compounding Wins is operated from England, United Kingdom. If you have any questions about this policy, you can contact me at <a href="mailto:hello@compoundingwins.com">hello@compoundingwins.com</a>.</p>
          </section>
          <section>
            <h2>The cookies I use</h2>
            <div>
              <div>
                <h3>Essential cookies</h3>
                <p>Always active — no consent required</p>
                <p>These cookies are strictly necessary for the website to function. They include session cookies that keep you logged in while you use your dashboard. Without these cookies, the service cannot be provided.</p>
                <ul>
                  <li>Authentication session tokens (Supabase)</li>
                  <li>Security and fraud prevention</li>
                </ul>
              </div>
              <div>
                <h3>Analytics and advertising cookies</h3>
                <p>Requires consent</p>
                <p>I use the Reddit Pixel to understand how visitors find and use my site, and to measure the effectiveness of my advertising campaigns. This involves Reddit placing cookies on your device.</p>
                <ul>
                  <li>Reddit Pixel (rp.gif) — tracks page visits and signup conversions</li>
                  <li>Data is processed by Reddit Inc. in accordance with their privacy policy</li>
                </ul>
              </div>
            </div>
          </section>
          <section>
            <h2>Your rights and how to control cookies</h2>
            <p>Under PECR, you have the right to refuse non-essential cookies. You can control and delete cookies through your browser settings. Please note that disabling cookies may affect the functionality of this website.</p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>
          </section>
          <section>
            <h2>Third-party cookies</h2>
            <p>Some cookies are placed by third-party services that appear on my pages. I do not control the setting of these cookies and you should check the relevant third-party websites for more information:</p>
            <ul>
              <li><a href="https://www.reddit.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">Reddit Privacy Policy</a></li>
            </ul>
          </section>
          <section>
            <h2>Changes to this policy</h2>
            <p>I may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated date. I encourage you to review this policy periodically.</p>
          </section>
          <section>
            <h2>Contact me</h2>
            <p>If you have any questions about my use of cookies, please contact me at <a href="mailto:hello@compoundingwins.com">hello@compoundingwins.com</a>.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
