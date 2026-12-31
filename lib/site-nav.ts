import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { fetchPublishedGuides, guidePath, tipCount } from "@/lib/blog-guides";
import { GUIDE_GROUPS, SERVICE_GROUPS, type GroupItem } from "@/lib/site-groups";

// Public (anon) client: the database's own rules hide drafts from it. Answers are kept for an hour,
// so the menus don't add database calls to every page view.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { global: { fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 3600 } } as RequestInit) } }
);

export interface NavItem extends GroupItem {
  href: string;
  tips?: number;
  updatedAt?: string;
}

export interface NavGroup {
  heading: string;
  items: NavItem[];
}

// Published guides & services in their groups, for the menus, homepage & index pages. cache() means
// the header, page & footer share one lookup.
export const getSiteNav = cache(async () => {
  const [guides, { data: servicePages }] = await Promise.all([
    fetchPublishedGuides(supabase),
    supabase.from("service_pages").select("slug, service_name"),
  ]);

  const guideGroups: NavGroup[] = GUIDE_GROUPS.map((group) => ({
    heading: group.heading,
    items: group.items.flatMap((item) => {
      const guide = guides.find((g) => g.slug === item.slug);
      return guide
        ? [{ ...item, href: guidePath(guide, guides), tips: tipCount(guide), updatedAt: guide.updated_at as string }]
        : [];
    }),
  }));

  const serviceSlugs = new Set((servicePages ?? []).map((p) => p.slug));
  const serviceGroups: NavGroup[] = SERVICE_GROUPS.map((group) => ({
    heading: group.heading,
    items: group.items.filter((i) => serviceSlugs.has(i.slug)).map((i) => ({ ...i, href: `/services/${i.slug}` })),
  }));

  return { guideGroups, serviceGroups, guideCount: guides.length };
});
