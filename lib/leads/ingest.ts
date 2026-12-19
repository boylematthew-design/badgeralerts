import type { SupabaseClient } from "@supabase/supabase-js";
import { SETTINGS, SUBREDDIT_BLOCKLIST } from "./config";
import type { FoundPost } from "./f5bot";
import { prefilter, termWeight, tokenize } from "./prefilter";
import { buildSystemPrompt, hasAi, scorePost, type Example } from "./scorer";

// Words that keep turning up in posts Matthew likes or rejects move the keyword score up or down.
export function learnWeights(rated: Example[]): Map<string, number> {
  const counts = new Map<string, { good: number; bad: number }>();
  for (const { title, status } of rated) {
    for (const term of tokenize(title)) {
      const c = counts.get(term) ?? { good: 0, bad: 0 };
      if (status === "not_helpful") c.bad++;
      else c.good++;
      counts.set(term, c);
    }
  }
  return new Map([...counts].map(([term, c]) => [term, termWeight(c.good, c.bad)]));
}

// Scores & stores the posts from one alert email. Safe to run twice: known posts are skipped.
export async function ingestPosts(db: SupabaseClient, posts: FoundPost[]) {
  if (posts.length === 0) return { newLeads: 0, aiFailed: false };

  const [known, subs, ratedRows] = await Promise.all([
    db.from("leads").select("external_id").in("external_id", posts.map((p) => p.externalId)),
    db.from("lead_subreddits").select("name, status").in("name", posts.map((p) => p.subreddit)),
    db.from("leads").select("title, status, note").in("status", ["useful", "commented", "not_helpful"])
      .order("rated_at", { ascending: false }).limit(500),
  ]);
  const failed = known.error ?? subs.error ?? ratedRows.error;
  if (failed) throw new Error(failed.message);

  const knownIds = new Set((known.data ?? []).map((r) => r.external_id));
  const subStatus = new Map((subs.data ?? []).map((s) => [s.name, s.status]));
  const rated = (ratedRows.data ?? []) as Example[];
  const weights = learnWeights(rated);
  const system = buildSystemPrompt(rated.slice(0, 40));
  let aiCalls = 0;
  let aiFailed = false;

  const rows = await Promise.all(
    posts.filter((p) => !knownIds.has(p.externalId)).map(async (p) => {
      const kw = prefilter(p.title, p.body, weights);
      const row = {
        external_id: p.externalId, url: p.url, title: p.title, body: p.body,
        subreddit: p.subreddit, author: p.author, keyword: p.keyword,
        keyword_score: kw.score, ai_score: null as number | null, category: kw.category as string | null,
        reason: kw.matched.length ? `Matched: ${[...new Set(kw.matched)].slice(0, 3).join("; ")}`.slice(0, 400) : null,
        status: "new",
      };
      const sub = subStatus.get(p.subreddit);
      if (sub === "blocked" || sub === "muted" || SUBREDDIT_BLOCKLIST.includes(p.subreddit)) return { ...row, status: "skipped" };
      if (kw.excluded) return { ...row, status: "filtered", reason: "Looks like hiring, selling or a beginner question" };

      if (hasAi() && aiCalls < SETTINGS.maxAiCallsPerEmail) {
        aiCalls++;
        try {
          const ai = await scorePost(system, p);
          if (ai) {
            row.ai_score = ai.score;
            row.category = ai.category ?? row.category;
            row.reason = ai.reason || row.reason;
          }
        } catch (e) {
          aiFailed = true;
          console.error("Lead AI scoring failed, using the keyword score:", e);
        }
      }
      const passes = row.ai_score === null ? row.keyword_score >= SETTINGS.minKeywordScore : row.ai_score >= SETTINGS.minAiScore;
      return { ...row, status: passes ? "new" : "filtered" };
    })
  );

  if (rows.length) {
    const { error } = await db.from("leads").upsert(rows, { onConflict: "external_id", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
  }
  return { newLeads: rows.filter((r) => r.status === "new").length, aiFailed };
}
