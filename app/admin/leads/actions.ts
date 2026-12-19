"use server";

import { getAdminSupabase } from "@/lib/admin-supabase";
import { SETTINGS } from "@/lib/leads/config";

// Server actions for /admin/leads. They can be called directly, not just from the page, so each one
// checks the user is an admin & validates what it's given.

const RATINGS = ["new", "useful", "commented", "not_helpful"];
const isId = (id: unknown): id is number => Number.isSafeInteger(id) && (id as number) > 0;

async function requireAdmin() {
  const db = await getAdminSupabase();
  if (!db) throw new Error("Unauthorised");
  return db;
}

export async function rateLead(id: number, status: string, note: string) {
  const db = await requireAdmin();
  if (!isId(id) || !RATINGS.includes(status) || typeof note !== "string") throw new Error("Invalid rating");

  const { data: lead, error } = await db.from("leads")
    .update({
      status,
      seen: true,
      note: note.trim().slice(0, 500) || null,
      rated_at: status === "new" ? null : new Date().toISOString(),
    })
    .eq("id", id).select("subreddit").single();
  if (error) throw new Error("Couldn't save the rating");

  // Mute a subreddit that keeps sending unhelpful posts, unless it was allowed or blocked by hand.
  if (status === "not_helpful" && lead.subreddit) {
    const count = (statuses: string[]) =>
      db.from("leads").select("id", { count: "exact", head: true }).eq("subreddit", lead.subreddit).in("status", statuses);
    const [bad, good, sub] = await Promise.all([
      count(["not_helpful"]),
      count(["useful", "commented"]),
      db.from("lead_subreddits").select("status").eq("name", lead.subreddit).maybeSingle(),
    ]);
    const undecided = !sub.error && (!sub.data || sub.data.status === "unknown");
    if (undecided && good.count === 0 && (bad.count ?? 0) >= SETTINGS.autoMuteAfterNotHelpful) {
      await db.from("lead_subreddits").upsert({ name: lead.subreddit, status: "muted", updated_at: new Date().toISOString() });
    }
  }
}

export async function markSeen(id: number | "all") {
  const db = await requireAdmin();
  if (id !== "all" && !isId(id)) throw new Error("Invalid lead");
  const query = db.from("leads").update({ seen: true }).eq("status", "new").eq("seen", false);
  const { error } = await (id === "all" ? query : query.eq("id", id));
  if (error) throw new Error("Couldn't update the lead");
}

// Allow or skip a subreddit. Posts already waiting move with it.
export async function setSubreddit(name: string, status: string) {
  const db = await requireAdmin();
  if (typeof name !== "string" || !/^[a-z0-9_]{1,50}$/.test(name) || !["allowed", "blocked"].includes(status)) {
    throw new Error("Invalid subreddit");
  }
  const { error } = await db.from("lead_subreddits").upsert({ name, status, updated_at: new Date().toISOString() });
  if (error) throw new Error("Couldn't save the subreddit");
  const [from, to] = status === "blocked" ? ["new", "skipped"] : ["skipped", "new"];
  const { error: moveError } = await db.from("leads").update({ status: to }).eq("subreddit", name).eq("status", from);
  if (moveError) throw new Error("Couldn't move the posts");
}
