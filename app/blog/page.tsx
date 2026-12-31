import { createClient } from "@supabase/supabase-js";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import GuideFinder from "@/components/site/GuideFinder";
import { fetchPublishedGuides, guidePath, tipCount } from "@/lib/blog-guides";
import { GUIDE_GROUPS } from "@/lib/site-groups";

export const metadata = {
  title: "Marketing guides | Compounding Wins",
  description:
    "Free, regularly updated digital marketing guides covering Google Maps, Reddit, SEO, and more — packed with practical tips.",
  alternates: { canonical: "/blog" },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function BlogIndexPage() {
  const guides = await fetchPublishedGuides(supabase);
  const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
  const details = (guide: (typeof guides)[number], name: string) => ({
    href: guidePath(guide, guides),
    name,
    title: guide.title,
    tips: tipCount(guide),
  });

  // Topics, order & short names come from lib/site-groups.ts. A new guide that isn't in a group yet
  // still shows, under "More guides" with its full title.
  const grouped = new Set(GUIDE_GROUPS.flatMap((group) => group.items.map((item) => item.slug)));
  const groups = [
    ...GUIDE_GROUPS.map((group) => ({
      heading: group.heading,
      guides: group.items.flatMap((item) => {
        const guide = bySlug.get(item.slug);
        return guide ? [details(guide, item.name)] : [];
      }),
    })),
    {
      heading: "More guides",
      guides: guides.filter((guide) => !grouped.has(guide.slug)).map((guide) => details(guide, guide.title)),
    },
  ].filter((group) => group.guides.length > 0);

  return (
    <Page>
      <div className="wrap band">
        <PageHead
          title="Marketing guides, updated as I learn"
          intro={`${guides.length} free guides to SEO, AI search & online marketing. Each is a list of practical tips you can work through yourself, with new ones added regularly.`}
        />
        {groups.length === 0 ? <p>No guides published yet. Check back soon.</p> : <GuideFinder groups={groups} />}
      </div>
    </Page>
  );
}
