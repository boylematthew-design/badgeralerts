import Link from "next/link";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";

export const metadata = { title: "Page not found | Compounding Wins" };

export default function NotFound() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead title="I can't find that page" intro="It may have moved, or the address may have a typo in it." />
        <ul className="rows article">
          <li><Link href="/blog">Guides</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/">Homepage</Link></li>
        </ul>
      </div>
    </Page>
  );
}
