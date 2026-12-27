import { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { TEAM } from "@/lib/team";
import { TOOLS } from "@/lib/tools";
import { guidePath } from "@/lib/blog-guides";
import { CASE_STUDIES } from "@/lib/case-studies";

const BASE_URL = "https://www.compoundingwins.com";

// Vercel caches the sitemap. Admin saves refresh it straight away (lib/indexnow.ts); this rebuilds
// it at least hourly as a safety net, e.g. after an edit made directly in Supabase.
export const revalidate = 3600;

// Every URL gets a lastmod (lastModified) that is the date its content really changed. Google only
// trusts lastmod when it's consistently accurate, so never use new Date() here: that claims every
// page changed on every crawl, and Google then ignores lastmod for the whole site.
//
// Pages built from code (not the database) keep their date by hand below, in lib/tools.ts and in
// lib/team.ts. Bump the date when you make a real change to that page's content (not for
// behind-the-scenes code tweaks). Pages that list guides or tools also move forward automatically
// when a newer guide or tool is published.
const PAGE_UPDATED = {
  home: "2026-12-25",
  about: "2026-12-25",
  contact: "2026-11-28",
  services: "2026-12-25",
  caseStudies: "2026-12-27",
  tools: "2026-10-30",
  consulting: "2026-11-25",
  faq: "2026-11-28",
  blog: "2026-11-25",
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// The most recent of several dates (ignores missing or invalid ones).
function latest(...dates: (string | Date | null | undefined)[]): Date {
  const times = dates
    .map((d) => (d ? new Date(d).getTime() : NaN))
    .filter((t) => !Number.isNaN(t));
  return new Date(Math.max(...times));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data }, { data: servicePageRows }] = await Promise.all([
    supabase
      .from("guides")
      .select("id, slug, parent_id, title, topic_name, updated_at")
      .eq("site", "badgeralerts")
      .eq("published", true),
    // Published service pages only (RLS hides drafts from this public client).
    supabase.from("service_pages").select("slug, updated_at"),
  ]);
  const guides = data ?? [];
  const servicePagesData = servicePageRows ?? [];

  const newestGuide = latest(...guides.map((g) => g.updated_at));
  const newestTool = latest(...TOOLS.map((t) => t.updated));

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: latest(PAGE_UPDATED.home, newestGuide, newestTool), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: latest(PAGE_UPDATED.about), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: latest(PAGE_UPDATED.contact), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services`, lastModified: latest(PAGE_UPDATED.services, ...servicePagesData.map((p) => p.updated_at)), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/case-studies`, lastModified: latest(PAGE_UPDATED.caseStudies, ...CASE_STUDIES.map((c) => c.updated)), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools`, lastModified: latest(PAGE_UPDATED.tools, newestTool), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/consulting`, lastModified: latest(PAGE_UPDATED.consulting), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: latest(PAGE_UPDATED.faq), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: latest(PAGE_UPDATED.blog, newestGuide), changeFrequency: "weekly", priority: 0.9 },
  ];

  const blogPages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}${guidePath(guide, guides)}`,
    lastModified: new Date(guide.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Each service page's updated_at is set by the database whenever its visible content changes
  // (migration 021), and the shared parts of the page (layout, graphics) rarely change.
  const servicePages: MetadataRoute.Sitemap = servicePagesData.map((page) => ({
    url: `${BASE_URL}/services/${page.slug}`,
    lastModified: new Date(page.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${BASE_URL}/tools/${tool.slug}`,
    lastModified: latest(tool.updated),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const authorPages: MetadataRoute.Sitemap = TEAM.map((person) => ({
    url: `${BASE_URL}/author/${person.slug}`,
    lastModified: latest(person.updated),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${BASE_URL}/case-studies/${study.id}`,
    lastModified: latest(study.updated),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages, ...servicePages, ...toolPages, ...authorPages, ...caseStudyPages];
}
