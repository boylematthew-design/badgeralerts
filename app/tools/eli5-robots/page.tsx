import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import Eli5Robots from "@/components/tools/eli5-robots/Eli5Robots";

export const metadata = {
  title: "ELI5 my robots.txt | Free tool | Compounding Wins",
  description:
    "Upload or paste your robots.txt and get a plain-English explanation of what it's telling search engines and AI bots. Runs entirely in your browser — nothing is uploaded.",
  alternates: { canonical: "/tools/eli5-robots" },
};

export default function Eli5RobotsPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="ELI5 my robots.txt"
          intro="Upload or paste your robots.txt and get a plain-English explanation of what it’s telling search engines and AI bots, line by line, with no jargon. It all happens in your browser; nothing is uploaded anywhere."
          crumbs={[{ href: "/tools", label: "Free tools" }, { href: "/blog/technical-seo", label: "Technical SEO guide" }]}
        />
        <Eli5Robots />
      </div>
    </Page>
  );
}
