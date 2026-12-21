// Service pages (/services/[slug]) live in the service_pages table (migration 021) and every word
// is edited in /admin/services. This file holds the shape of a page, the length limits (matching
// the database check constraints) and cleanServicePage(), which re-checks everything the admin
// form sends before it's saved.

import type { SupabaseClient } from "@supabase/supabase-js";

export interface ServiceItem {
  anchor: string; // #link to this service on the page, e.g. "monthly-reporting"
  title: string;
  summary: string;
  bullets: string[];
  graphic: string; // a key from SERVICE_GRAPHICS
}

export interface PricingFeature {
  label: string;
  audit: boolean;
  monthly: boolean;
}

export interface ServicePage {
  id: string;
  slug: string;
  guide_id: string | null;
  published: boolean;
  service_name: string;
  summary: string | null;
  meta_title: string | null;
  meta_description: string | null;
  hero_title: string;
  hero_intro: string | null;
  intro_text: string | null;
  services_heading: string | null;
  services_intro: string | null;
  services: ServiceItem[];
  note_title: string | null;
  note_text: string | null;
  pricing_heading: string | null;
  pricing_intro: string | null;
  audit_price: string | null;
  monthly_price: string | null;
  pricing_features: PricingFeature[];
  created_at: string;
  updated_at: string;
}

// The graphics an admin can pick for a service (drawn in components/ServiceGraphic.tsx).
export const SERVICE_GRAPHICS = [
  { value: "performance-report", label: "Performance report (chart)" },
  { value: "profile-checklist", label: "Profile checklist" },
  { value: "photo-grid", label: "Photo grid" },
  { value: "review-stars", label: "Review stars" },
  { value: "review-reply", label: "Review & reply" },
  { value: "posts-calendar", label: "Posts calendar" },
  { value: "menu-card", label: "Menu card" },
  { value: "map-apps", label: "Map apps & directories" },
  { value: "sponsored-pin", label: "Sponsored map pin" },
  { value: "rank-grid", label: "Ranking grid" },
  { value: "sales-report", label: "Sales report" },
  { value: "keyword-targets", label: "Keyword targets" },
  { value: "category-tree", label: "Category structure" },
  { value: "product-page", label: "Product page check" },
  { value: "buying-guide", label: "Buying guide & category" },
  { value: "product-images", label: "Product images & alt text" },
  { value: "shopping-feed", label: "Product feed check" },
  { value: "ai-readiness", label: "AI shopping agent" },
  { value: "prompt-tracking", label: "AI prompt tracking" },
  { value: "product-reviews", label: "Product review" },
  { value: "reddit-insights", label: "Likes & dislikes" },
  { value: "press-mentions", label: "Brand mentions" },
  { value: "sales-funnel", label: "Sales funnel" },
  { value: "accessibility-check", label: "Accessibility check" },
  { value: "repeat-sales", label: "Subscription & referral" },
  { value: "traffic-drop", label: "Traffic drop chart" },
  { value: "change-timeline", label: "Change timeline" },
  { value: "demand-trend", label: "Search demand trend" },
  { value: "search-results", label: "Search results & AI answer" },
  { value: "competitor-ranks", label: "Competitor rankings" },
  { value: "crawler-check", label: "Crawler access" },
  { value: "redirect-map", label: "Redirect map" },
  { value: "duplicate-pages", label: "Duplicate pages" },
  { value: "content-review", label: "Content review" },
  { value: "manual-action", label: "Manual penalty" },
  { value: "spam-check", label: "Spam page check" },
  { value: "access-check", label: "Browser & country access" },
  { value: "hreflang-check", label: "Hreflang check" },
  { value: "popup-check", label: "Pop-up check" },
  { value: "hidden-text", label: "Hidden text & tricks" },
  { value: "local-checkout", label: "Local checkout" },
  { value: "language-switcher", label: "Language check" },
  { value: "country-device", label: "Country & device" },
  { value: "page-speed", label: "Page speed" },
  { value: "seo-settings", label: "SEO settings comparison" },
  { value: "page-source", label: "Page source check" },
  { value: "indexing-report", label: "Indexing report" },
  { value: "link-updates", label: "Link updates" },
  { value: "sitemap", label: "Sitemap" },
  { value: "crawl-logs", label: "Crawl logs" },
  { value: "heading-outline", label: "Heading structure" },
  { value: "video-ideas", label: "Video ideas" },
  { value: "channel-page", label: "Channel page" },
  { value: "video-chapters", label: "Thumbnail & chapters" },
  { value: "video-analytics", label: "Video analytics" },
  { value: "google-videos", label: "Google video results" },
  { value: "shorts-platforms", label: "Shorts across platforms" },
  { value: "comment-replies", label: "Comment replies" },
  { value: "video-ads", label: "Video ads" },
  { value: "listing-card", label: "Listing card" },
  { value: "title-test", label: "Title test" },
  { value: "booking-settings", label: "Booking settings" },
  { value: "pricing-calendar", label: "Pricing calendar" },
  { value: "guest-reviews", label: "Guest reviews" },
  { value: "guest-welcome", label: "Guest welcome" },
  { value: "host-profile", label: "Host profile" },
  { value: "direct-booking", label: "Direct booking check" },
  { value: "ai-fact-check", label: "AI fact check" },
  { value: "ai-follow-ups", label: "AI follow-up questions" },
  { value: "citation-sources", label: "AI citation sources" },
  { value: "reddit-threads", label: "Reddit threads AI cites" },
  { value: "ai-indexing", label: "AI indexing" },
  { value: "chatgpt-business", label: "ChatGPT Business Hub" },
  { value: "video-transcript", label: "Video transcript & chapters" },
  { value: "ai-attribution", label: "AI traffic" },
  { value: "local-basics", label: "Local foundations" },
  { value: "map-listings", label: "Map listings" },
  { value: "review-sites", label: "Review sites" },
  { value: "job-writeup", label: "Job write-up" },
  { value: "best-of-lists", label: "Best of lists & local links" },
  { value: "community-forums", label: "Local forums" },
  { value: "photo-rename", label: "Photo file names" },
  { value: "social-profiles", label: "Social profiles & messaging" },
  { value: "call-capture", label: "Call capture" },
  { value: "classified-ads", label: "Classified ads" },
  { value: "brand-ads", label: "Brand name ads" },
  { value: "brand-monitor", label: "Reddit brand monitoring" },
  { value: "subreddit-list", label: "Subreddit list" },
  { value: "remove-link-test", label: "Remove the link test" },
  { value: "subreddit-setup", label: "Branded subreddit" },
  { value: "ad-targeting", label: "Ad campaign settings" },
  { value: "promoted-post", label: "Promoted post" },
  { value: "tiktok-insights", label: "TikTok search insights" },
  { value: "search-demographics", label: "Search demographics" },
  { value: "tiktok-video-seo", label: "TikTok video keywords" },
  { value: "tiktok-bio", label: "TikTok bio" },
  { value: "tiktok-content", label: "TikTok content ideas" },
  { value: "tiktok-hook", label: "TikTok hook & cover" },
  { value: "tiktok-analytics", label: "TikTok analytics" },
  { value: "spark-ads", label: "Spark Ads" },
  { value: "trade-schema", label: "Trade schema" },
  { value: "job-photos", label: "Job photos" },
  { value: "gbp-chat", label: "Profile chat" },
  { value: "amazon-title", label: "Amazon title formula" },
  { value: "amazon-images", label: "Amazon images" },
  { value: "amazon-experiment", label: "Amazon A/B test" },
  { value: "amazon-questions", label: "Amazon customer questions" },
  { value: "mobile-listing", label: "Mobile listing" },
  { value: "stock-levels", label: "Stock levels" },
  { value: "sponsored-products", label: "Sponsored Products" },
] as const;

export const LIMITS = {
  slug: 80,
  serviceName: 80,
  summary: 400,
  metaTitle: 120,
  metaDescription: 320,
  heroTitle: 200,
  longText: 3000, // hero intro, intro text
  mediumText: 1500, // services intro, note, pricing intro
  heading: 200,
  price: 30,
  services: 30,
  serviceTitle: 150,
  serviceSummary: 600,
  bullets: 10,
  bullet: 300,
  anchor: 60,
  features: 20,
  featureLabel: 150,
};

// Roughly what Google shows before cutting text off (shown as counters in the admin).
export const META_TITLE_IDEAL = 60;
export const META_DESCRIPTION_IDEAL = 155;

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isValidSlug(value: string, max = LIMITS.slug): boolean {
  return SLUG_RE.test(value) && value.length <= max;
}

// Turns the admin form into a row to save, or an error message to show. Nothing from the browser is
// trusted: every field is trimmed and length-checked, the lists are rebuilt field by field, and the
// graphic must be one we know.
export function cleanServicePage(
  formData: FormData
): { error: string } | { row: Omit<ServicePage, "id" | "created_at" | "updated_at" | "guide_id"> & { guide_id: string | null } } {
  const text = (name: string) => ((formData.get(name) as string | null) ?? "").replace(/\r\n/g, "\n").trim();
  const tooLong = (value: string, max: number) => value.length > max;

  const slug = toSlug(text("slug"));
  if (!isValidSlug(slug)) return { error: "The URL slug needs letters or numbers (80 characters at most)." };

  const fields = {
    service_name: [text("service_name"), LIMITS.serviceName, "Service name"],
    summary: [text("summary"), LIMITS.summary, "Summary"],
    meta_title: [text("meta_title"), LIMITS.metaTitle, "Meta title"],
    meta_description: [text("meta_description"), LIMITS.metaDescription, "Meta description"],
    hero_title: [text("hero_title"), LIMITS.heroTitle, "Page title"],
    hero_intro: [text("hero_intro"), LIMITS.longText, "Header intro"],
    intro_text: [text("intro_text"), LIMITS.longText, "Intro text"],
    services_heading: [text("services_heading"), LIMITS.heading, "Services heading"],
    services_intro: [text("services_intro"), LIMITS.mediumText, "Services intro"],
    note_title: [text("note_title"), LIMITS.heading, "Note heading"],
    note_text: [text("note_text"), LIMITS.mediumText, "Note text"],
    pricing_heading: [text("pricing_heading"), LIMITS.heading, "Pricing heading"],
    pricing_intro: [text("pricing_intro"), LIMITS.mediumText, "Pricing intro"],
    audit_price: [text("audit_price"), LIMITS.price, "Audit price"],
    monthly_price: [text("monthly_price"), LIMITS.price, "Monthly price"],
  } as const;
  for (const [value, max, label] of Object.values(fields)) {
    if (tooLong(value, max)) return { error: `${label} is too long (${max} characters at most).` };
  }
  if (!fields.service_name[0]) return { error: "The service name is required." };
  if (!fields.hero_title[0]) return { error: "The page title is required." };

  const services = parseServices(text("services"));
  if ("error" in services) return services;
  const features = parseFeatures(text("pricing_features"));
  if ("error" in features) return features;

  const guideId = text("guide_id");
  if (guideId && !/^[0-9a-f-]{36}$/i.test(guideId)) return { error: "That guide doesn't exist." };

  const orNull = (key: keyof typeof fields) => fields[key][0] || null;
  return {
    row: {
      slug,
      guide_id: guideId || null,
      published: formData.get("published") === "on",
      service_name: fields.service_name[0],
      summary: orNull("summary"),
      meta_title: orNull("meta_title"),
      meta_description: orNull("meta_description"),
      hero_title: fields.hero_title[0],
      hero_intro: orNull("hero_intro"),
      intro_text: orNull("intro_text"),
      services_heading: orNull("services_heading"),
      services_intro: orNull("services_intro"),
      services: services.items,
      note_title: orNull("note_title"),
      note_text: orNull("note_text"),
      pricing_heading: orNull("pricing_heading"),
      pricing_intro: orNull("pricing_intro"),
      audit_price: orNull("audit_price"),
      monthly_price: orNull("monthly_price"),
      pricing_features: features.items,
    },
  };
}

function parseJsonArray(raw: string): unknown[] | null {
  try {
    const value = JSON.parse(raw || "[]");
    return Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function parseServices(raw: string): { error: string } | { items: ServiceItem[] } {
  const list = parseJsonArray(raw);
  if (!list) return { error: "The services list couldn't be read. Reload the page and try again." };
  if (list.length > LIMITS.services) return { error: `${LIMITS.services} services at most.` };

  const graphics = new Set<string>(SERVICE_GRAPHICS.map((g) => g.value));
  const anchors = new Set<string>();
  const items: ServiceItem[] = [];
  for (const [i, entry] of list.entries()) {
    const e = (entry ?? {}) as Record<string, unknown>;
    const title = str(e.title);
    const summary = str(e.summary);
    const n = i + 1;
    if (!title) return { error: `Service ${n} needs a title.` };
    if (title.length > LIMITS.serviceTitle) return { error: `Service ${n}'s title is too long.` };
    if (summary.length > LIMITS.serviceSummary) return { error: `Service ${n}'s description is too long.` };

    const bullets = (Array.isArray(e.bullets) ? e.bullets : []).map(str).filter(Boolean);
    if (bullets.length > LIMITS.bullets) return { error: `Service ${n} has too many bullets (${LIMITS.bullets} at most).` };
    if (bullets.some((b) => b.length > LIMITS.bullet)) return { error: `A bullet in service ${n} is too long.` };

    // An anchor made from the title if none was given; numbered if two services share one.
    let anchor = toSlug(str(e.anchor) || title).slice(0, LIMITS.anchor).replace(/-+$/, "");
    if (!anchor) anchor = `service-${n}`;
    for (let k = 2; anchors.has(anchor); k++) anchor = `${anchor.replace(/-\d+$/, "")}-${k}`;
    anchors.add(anchor);

    const graphic = str(e.graphic);
    items.push({ anchor, title, summary, bullets, graphic: graphics.has(graphic) ? graphic : "" });
  }
  return { items };
}

function parseFeatures(raw: string): { error: string } | { items: PricingFeature[] } {
  const list = parseJsonArray(raw);
  if (!list) return { error: "The pricing list couldn't be read. Reload the page and try again." };
  if (list.length > LIMITS.features) return { error: `${LIMITS.features} pricing rows at most.` };
  const items: PricingFeature[] = [];
  for (const entry of list) {
    const e = (entry ?? {}) as Record<string, unknown>;
    const label = str(e.label);
    if (!label) continue;
    if (label.length > LIMITS.featureLabel) return { error: "A pricing row is too long." };
    items.push({ label, audit: e.audit === true, monthly: e.monthly === true });
  }
  return { items };
}

// The published service page for a guide, if there is one (used to link a guide to its service page).
export async function fetchServicePageForGuide(supabase: SupabaseClient, guideId: string) {
  const { data } = await supabase
    .from("service_pages")
    .select("slug, service_name")
    .eq("guide_id", guideId)
    .eq("published", true)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data as { slug: string; service_name: string } | null;
}
