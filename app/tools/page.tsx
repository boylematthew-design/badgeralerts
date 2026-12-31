import Link from "next/link";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: "Free marketing & SEO tools | Compounding Wins",
  description:
    "Free digital marketing and SEO tools from Matthew Boyle. Simple, single-purpose tools that run in your browser, with no sign-up needed.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="Free marketing tools, no sign-up"
          intro="Small, single-purpose tools I've built to answer the questions I get asked most. Free to use, with new ones added as I build them."
        />
        <ul className="tool-list tool-index">
          {TOOLS.map((tool) => (
            <li key={tool.slug}>
              <h2><Link href={`/tools/${tool.slug}`}>{tool.name}</Link></h2>
              <p>{tool.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
