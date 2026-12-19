// Shared by the leads dashboard & its API route.
export const LEAD_VIEWS = [
  { key: "new", label: "To review" },
  { key: "commented", label: "Commented" },
  { key: "useful", label: "Useful" },
  { key: "not_helpful", label: "Not helpful" },
  { key: "filtered", label: "Filtered out" },
  { key: "skipped", label: "Skipped subs" },
] as const;

export type LeadView = (typeof LEAD_VIEWS)[number]["key"];
export type SubStatus = "unknown" | "allowed" | "blocked" | "muted";

export interface Lead {
  id: number;
  url: string;
  title: string;
  body: string;
  subreddit: string | null;
  author: string | null;
  keyword: string | null;
  keyword_score: number;
  ai_score: number | null;
  category: string | null;
  reason: string | null;
  status: LeadView;
  note: string | null;
  seen: boolean;
  found_at: string;
}

export interface LeadsData {
  leads: Lead[];
  counts: Record<LeadView, number>;
  unseen: number;
  newestId: number;
  subs: Record<string, SubStatus>;
  lastDelivery: { received_at: string; posts_found: number; new_leads: number; problem: string | null } | null;
}

export const isLeadView = (v: unknown): v is LeadView => LEAD_VIEWS.some((x) => x.key === v);
