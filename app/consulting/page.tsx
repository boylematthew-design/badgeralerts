import Link from "next/link";
import AuthorBox from "@/components/site/AuthorBox";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";

export const metadata = {
  title: "Consulting | Compounding Wins",
  description:
    "One-to-one digital marketing consulting with Matthew Boyle — strategy sessions and ongoing support for ambitious business owners.",
  alternates: { canonical: "/consulting" },
};

export default function ConsultingPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="Straight-talking advice, one-to-one"
          intro="Sometimes you don't need an agency. You need someone to sit down with you, look at what you've got, and tell you honestly what to do next. That's what consulting with me looks like."
        />
        <div className="article">
          <p>
            Whether it&apos;s a one-off strategy session to unblock a specific problem, or
            ongoing monthly support as an extra pair of expert eyes on your marketing, I tailor
            consulting around what you actually need, not a fixed package.
          </p>
          <h2>Let&apos;s talk about your business</h2>
          <p>
            Get in touch with a bit of background on your business and what you&apos;re trying
            to achieve, and I&apos;ll come back to you with how I can help.
          </p>
          <p><Link href="/contact">Send me a message</Link></p>
          <AuthorBox />
        </div>
      </div>
    </Page>
  );
}
