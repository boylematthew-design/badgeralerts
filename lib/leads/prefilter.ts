import { EXCLUDE_PATTERNS, PROBLEM_PHRASES, SUPPORT_WORDS, type Category } from "./config";

export interface PrefilterResult {
  excluded: boolean;
  score: number;
  category: Category | null;
  matched: string[];
}

// Learned weights come from your feedback: term -> adjustment (roughly -15..+15).
export function prefilter(title: string, body: string, learned: Map<string, number> = new Map()): PrefilterResult {
  const text = `${title}\n${body}`;
  if (EXCLUDE_PATTERNS.some((re) => re.test(text))) {
    return { excluded: true, score: 0, category: null, matched: [] };
  }

  let score = 0;
  const matched: string[] = [];
  const catScores = new Map<Category, number>();
  for (const p of PROBLEM_PHRASES) {
    const m = text.match(p.phrase);
    if (m) {
      // Title matches count a bit more than body matches.
      const w = p.phrase.test(title) ? Math.round(p.weight * 1.2) : p.weight;
      score += w;
      matched.push(m[0]);
      catScores.set(p.category, (catScores.get(p.category) ?? 0) + w);
    }
  }
  if (score > 0) {
    for (const s of SUPPORT_WORDS) if (s.word.test(text)) score += s.weight;
  }

  // Apply what you've taught it.
  if (learned.size > 0) {
    let adj = 0;
    for (const t of tokenize(title)) adj += learned.get(t) ?? 0;
    score += Math.max(-30, Math.min(30, Math.round(adj)));
  }

  let category: Category | null = null;
  let best = 0;
  for (const [c, s] of catScores) if (s > best) { best = s; category = c; }

  return { excluded: false, score: Math.max(0, Math.min(100, score)), category, matched };
}

const STOP = new Set(
  "the a an and or but if of to in on for with my our your is are was were be been it its this that i we you me us have has had do does did not no can could would should will just so at by from as about what why how when any some all after since".split(" ")
);

// Single words (4+ letters) plus two-word phrases, used for learning.
export function tokenize(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9%\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && !STOP.has(w));
  const out = new Set<string>();
  for (const w of words) if (w.length >= 4) out.add(w);
  for (let i = 0; i < words.length - 1; i++) out.add(`${words[i]} ${words[i + 1]}`);
  return [...out];
}

// Turn good/bad counts into a score adjustment. Needs at least 2 ratings to count.
export function termWeight(good: number, bad: number): number {
  if (good + bad < 2) return 0;
  return Math.round(Math.log((good + 1) / (bad + 1)) * 6);
}
