import { getAdminSupabase } from "@/lib/admin-supabase";
import { LEAD_VIEWS, isLeadView, type LeadsData, type SubStatus } from "@/lib/leads/views";

// The data behind /admin/leads, refreshed every minute while the page is open. Admins only.
export async function GET(request: Request) {
  const db = await getAdminSupabase();
  if (!db) return Response.json({ error: "Unauthorised" }, { status: 401 });

  const asked = new URL(request.url).searchParams.get("view");
  const view = isLeadView(asked) ? asked : "new";
  const count = () => db.from("leads").select("id", { count: "exact", head: true });

  const [leads, unseen, newest, subs, delivery, counts] = await Promise.all([
    db.from("leads")
      .select("id, url, title, body, subreddit, author, keyword, keyword_score, ai_score, category, reason, status, note, seen, found_at")
      .eq("status", view).order("found_at", { ascending: false }).order("id", { ascending: false }).limit(100),
    count().eq("status", "new").eq("seen", false),
    db.from("leads").select("id").eq("status", "new").order("id", { ascending: false }).limit(1),
    db.from("lead_subreddits").select("name, status"),
    db.from("lead_deliveries").select("received_at, posts_found, new_leads, problem").order("received_at", { ascending: false }).limit(1),
    Promise.all(LEAD_VIEWS.map((v) => count().eq("status", v.key))),
  ]);
  const error = leads.error ?? newest.error ?? subs.error ?? delivery.error;
  if (error) {
    console.error("Leads failed to load:", error);
    // 42P01 / PGRST205: the tables don't exist yet
    const setup = error.code === "42P01" || error.code === "PGRST205";
    return Response.json({ error: "Couldn't load leads", setup }, { status: 500 });
  }

  return Response.json({
    leads: leads.data,
    counts: Object.fromEntries(LEAD_VIEWS.map((v, i) => [v.key, counts[i].count ?? 0])),
    unseen: unseen.count ?? 0,
    newestId: newest.data?.[0]?.id ?? 0,
    subs: Object.fromEntries((subs.data ?? []).map((s) => [s.name, s.status as SubStatus])),
    lastDelivery: delivery.data?.[0] ?? null,
  } as LeadsData);
}
