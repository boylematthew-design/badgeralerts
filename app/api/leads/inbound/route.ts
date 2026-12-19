import { Resend } from "resend";
import { getServiceSupabase } from "@/lib/admin-supabase";
import { parseF5BotEmail } from "@/lib/leads/f5bot";
import { ingestPosts } from "@/lib/leads/ingest";

export const maxDuration = 60;

// Resend calls this whenever an email reaches our receiving address.
//
// Security: anyone can call this URL, so nothing happens unless Resend's signature is valid
// (RESEND_WEBHOOK_SECRET). Anyone can also email the address, so only emails from f5bot.com are
// read, plus LEADS_TEST_SENDER if set, for forwarding an alert by hand. A sender can be faked, so
// the parser treats the content as untrusted text & only keeps Reddit or F5Bot links.
function isAllowedSender(from: string) {
  const address = (from.match(/<([^<>]+)>\s*$/)?.[1] ?? from).trim().toLowerCase();
  const test = process.env.LEADS_TEST_SENDER?.trim().toLowerCase();
  return address.endsWith("@f5bot.com") || (Boolean(test) && address === test);
}

export async function POST(request: Request) {
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;
  if (!webhookSecret) return Response.json({ error: "Not set up" }, { status: 503 });

  const resend = new Resend(process.env.RESEND_API_KEY);
  const payload = await request.text();
  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp: request.headers.get("svix-timestamp") ?? "",
        signature: request.headers.get("svix-signature") ?? "",
      },
      webhookSecret,
    });
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  if (event.type !== "email.received") return Response.json({ ignored: true });
  const { email_id, from, subject } = event.data;
  // Skips F5Bot's welcome & account emails as well as other senders.
  if (!isAllowedSender(from) || !/F5Bot found something/i.test(subject)) return Response.json({ ignored: true });

  const db = getServiceSupabase();
  const log = (row: { posts_found?: number; new_leads?: number; problem: string | null }) =>
    db.from("lead_deliveries").upsert({ email_id, ...row });

  try {
    // The webhook only says an email arrived. The content is fetched separately.
    const { data: email, error } = await resend.emails.receiving.get(email_id);
    if (error || !email) throw new Error(`Couldn't fetch the email: ${error?.message ?? "empty reply"}`);

    const posts = parseF5BotEmail(email.html ?? "");
    const { newLeads, aiFailed } = await ingestPosts(db, posts);
    const problem = posts.length === 0
      ? "No Reddit posts could be read from this email"
      : aiFailed ? "AI scoring failed, so keyword scores were used" : null;
    const { error: logError } = await log({ posts_found: posts.length, new_leads: newLeads, problem });
    if (logError) throw new Error(logError.message);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Lead email failed:", e);
    await log({ problem: (e instanceof Error ? e.message : "Unknown error").slice(0, 300) });
    return Response.json({ error: "Failed" }, { status: 500 }); // Resend tries again later
  }
}
