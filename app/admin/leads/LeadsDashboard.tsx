"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORY_LABELS, type Category } from "@/lib/leads/config";
import { LEAD_VIEWS, type Lead, type LeadsData, type LeadView } from "@/lib/leads/views";
import { markSeen, rateLead, setSubreddit } from "./actions";

const REFRESH_MS = 60_000;
const button = "text-sm font-semibold px-3 py-2 rounded-lg border transition disabled:opacity-50";
const plain = `${button} border-slate-300 bg-white text-slate-700 hover:bg-slate-50`;
const selected = `${button} border-slate-900 bg-slate-900 text-white`;

const RATINGS: { status: LeadView; label: string }[] = [
  { status: "useful", label: "Useful" },
  { status: "commented", label: "Commented" },
  { status: "not_helpful", label: "Not helpful" },
];

function ago(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  return `${Math.round(hours / 24)} days ago`;
}

function chime() {
  try {
    const ctx = new AudioContext();
    [880, 1320].forEach((frequency, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.16;
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
    setTimeout(() => ctx.close(), 1000);
  } catch {
    // No audio available. The notification & tab title still work.
  }
}

export default function LeadsDashboard() {
  const [view, setView] = useState<LeadView>("new");
  const [data, setData] = useState<LeadsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState(false);
  const [alertsOn, setAlertsOn] = useState(false);
  const newestId = useRef<number | null>(null);
  const currentView = useRef<LeadView>("new");

  const refresh = useCallback(async () => {
    const asked = currentView.current;
    try {
      const res = await fetch(`/api/leads?view=${asked}`, { cache: "no-store" });
      if (res.status === 401) {
        setError("You've been signed out. Please log in again.");
        return;
      }
      const json = await res.json();
      if (asked !== currentView.current) return; // switched tab while this was loading
      if (!res.ok) {
        setError(json.setup
          ? "The leads tables aren't set up yet. Run 022_leads.sql in Supabase."
          : "Couldn't load your leads. Trying again in a minute.");
        return;
      }
      const next = json as LeadsData;
      setError(null);
      setData(next);

      if (newestId.current !== null && next.newestId > newestId.current && next.unseen > 0) {
        chime();
        if ("Notification" in window && Notification.permission === "granted") {
          try {
            const n = new Notification("New lead to review", {
              body: asked === "new" ? next.leads[0]?.title : undefined,
              tag: "leads",
            });
            n.onclick = () => window.focus();
          } catch {
            // Some mobile browsers don't allow notifications from a page.
          }
        }
      }
      newestId.current = Math.max(newestId.current ?? 0, next.newestId);
    } catch {
      setError("Couldn't reach the server. Trying again in a minute.");
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(() => {
      setAlertsOn("Notification" in window && Notification.permission === "granted");
      refresh();
    }, 0);
    const timer = setInterval(refresh, REFRESH_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [refresh]);

  const unseen = data?.unseen ?? 0;
  useEffect(() => {
    document.title = unseen > 0 ? `(${unseen}) Leads` : "Leads";
    if ("setAppBadge" in navigator) {
      (unseen > 0 ? navigator.setAppBadge(unseen) : navigator.clearAppBadge()).catch(() => {});
    }
  }, [unseen]);

  function changeView(next: LeadView) {
    currentView.current = next;
    setView(next);
    setData((d) => d && { ...d, leads: [] });
    refresh();
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    let failed = false;
    try {
      await action();
    } catch {
      failed = true;
    }
    await refresh();
    if (failed) setError("That didn't save. Please try again.");
    setBusy(false);
  }

  async function turnOnAlerts() {
    chime(); // browsers only allow sound after a click, so this also unlocks it
    if ("Notification" in window) setAlertsOn((await Notification.requestPermission()) === "granted");
  }

  const last = data?.lastDelivery;

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Leads</h1>
          <p className="text-sm text-slate-600 mt-1">
            {last
              ? `Last alert email ${ago(last.received_at)}: ${last.posts_found} ${last.posts_found === 1 ? "post" : "posts"} found, ${last.new_leads} to review.`
              : data ? "No alert emails received yet." : error ? "" : "Loading…"}
          </p>
          {last?.problem && <p className="text-sm text-amber-800 mt-1 break-words">Problem with that email: {last.problem}.</p>}
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {!alertsOn && (
            <button type="button" onClick={turnOnAlerts} className={`${button} border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800`}>
              Turn on alerts
            </button>
          )}
          {unseen > 0 && (
            <button type="button" disabled={busy} onClick={() => run(() => markSeen("all"))} className={plain}>
              Mark all as seen
            </button>
          )}
        </div>
      </div>

      {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <div className="flex flex-wrap gap-2 mb-6">
        {LEAD_VIEWS.map((v) => (
          <button key={v.key} type="button" aria-pressed={view === v.key} onClick={() => changeView(v.key)} className={view === v.key ? selected : plain}>
            {v.label} ({data?.counts[v.key] ?? 0})
          </button>
        ))}
      </div>

      {data && data.leads.length === 0 && data.counts[view] === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <p className="text-slate-600 text-sm">
            {view === "new" ? "Nothing to review right now. New leads will appear here by themselves." : "Nothing here yet."}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {data?.leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            subStatus={(lead.subreddit && data.subs[lead.subreddit]) || "unknown"}
            note={notes[lead.id] ?? lead.note ?? ""}
            busy={busy}
            onNote={(text) => setNotes((n) => ({ ...n, [lead.id]: text }))}
            onOpen={() => { if (lead.status === "new" && !lead.seen) run(() => markSeen(lead.id)); }}
            onRate={(status) => run(() => rateLead(lead.id, status, notes[lead.id] ?? lead.note ?? ""))}
            onSub={(status) => run(() => setSubreddit(lead.subreddit!, status))}
          />
        ))}
      </div>
    </>
  );
}

function LeadCard({ lead, subStatus, note, busy, onNote, onOpen, onRate, onSub }: {
  lead: Lead;
  subStatus: string;
  note: string;
  busy: boolean;
  onNote: (text: string) => void;
  onOpen: () => void;
  onRate: (status: LeadView) => void;
  onSub: (status: "allowed" | "blocked") => void;
}) {
  const isUnseen = lead.status === "new" && !lead.seen;
  return (
    <article className={`bg-white rounded-2xl border p-4 sm:p-6 ${isUnseen ? "border-emerald-600" : "border-slate-200"}`}>
      <p className="text-xs font-semibold text-slate-600 mb-2">
        {isUnseen && <span className="text-emerald-700">New · </span>}
        {lead.ai_score === null ? "Keyword" : "AI"} score {lead.ai_score ?? lead.keyword_score}
        {lead.category && ` · ${CATEGORY_LABELS[lead.category as Category] ?? lead.category}`}
        {` · Found ${ago(lead.found_at)}`}
      </p>
      <h2 className="text-lg font-bold text-slate-900 leading-snug break-words">
        <a href={lead.url} target="_blank" rel="noopener noreferrer" onClick={onOpen} className="hover:underline">{lead.title}</a>
      </h2>
      <p className="text-sm text-slate-600 mt-1 break-words">
        {lead.subreddit && `r/${lead.subreddit}`}{lead.author && ` · by ${lead.author}`}{lead.keyword && ` · matched “${lead.keyword}”`}
      </p>
      {lead.reason && <p className="text-sm text-slate-800 mt-3 break-words">{lead.reason}</p>}
      {lead.body && (
        <details className="mt-3">
          <summary className="text-sm font-semibold text-emerald-700 cursor-pointer">Read the extract</summary>
          <p className="text-sm text-slate-600 leading-relaxed mt-2 break-words">{lead.body}</p>
        </details>
      )}

      {lead.subreddit && (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600">
          <span>
            {subStatus === "allowed" ? "You allow this subreddit."
              : subStatus === "blocked" ? "You skip this subreddit."
              : subStatus === "muted" ? "Muted after 5 unhelpful posts."
              : "Subreddit rules not checked."}
          </span>
          <a href={`https://www.reddit.com/r/${lead.subreddit}/about/rules`} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline">
            Read the rules
          </a>
          {subStatus !== "allowed" && (
            <button type="button" disabled={busy} onClick={() => onSub("allowed")} className="font-semibold text-slate-800 underline py-1">Allow it</button>
          )}
          {subStatus !== "blocked" && (
            <button type="button" disabled={busy} onClick={() => onSub("blocked")} className="font-semibold text-slate-800 underline py-1">Always skip it</button>
          )}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          value={note}
          maxLength={500}
          onChange={(e) => onNote(e.target.value)}
          aria-label="Note"
          placeholder="Note (optional, helps it learn)"
          className="flex-1 min-w-0 text-sm border border-slate-300 rounded-lg px-3 py-2 text-slate-900 placeholder:text-slate-500"
        />
        <div className="flex flex-wrap gap-2">
          {RATINGS.map((r) => (
            <button key={r.status} type="button" disabled={busy} aria-pressed={lead.status === r.status} onClick={() => onRate(r.status)} className={lead.status === r.status ? selected : plain}>
              {r.label}
            </button>
          ))}
          {lead.status !== "new" && (
            <button type="button" disabled={busy} onClick={() => onRate("new")} className={plain}>Move to review</button>
          )}
        </div>
      </div>
    </article>
  );
}
