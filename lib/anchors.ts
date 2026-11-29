// Readable #anchors for tips and sections on guide pages, e.g. /blog/ecommerce-seo#products-gift-guides
// instead of #tip-25. Descriptive anchors tell search engines and AI tools what each part of the
// page is about (the way Wikipedia's #Early_life does), and read better when a link is shared.
//
// An anchor is made once, from the title, when a tip or section is first saved, and then stored
// (tips.anchor / tip_sections.anchor, migration 019), so editing a title later never breaks a link
// someone has already shared. It can be changed by hand in the admin.

export const MAX_ANCHOR_LENGTH = 60;
const MAX_WORDS = 4;

// Little words that add length but no meaning.
const STOP_WORDS = new Set(
  ("a an the and or but nor so yet of to in on at by for from with into onto about as than then " +
    "your you you're yours our we us my me i it its it's this that these those there their them they " +
    "is are be been being was were am do does did doing have has had can could should would will " +
    "just very really more most much many any every each some all not no also even only what which " +
    "who whom whose when where why how if up out off over again further once here own same").split(" ")
);

// Generic instruction verbs at the start of a tip ("Get…", "Make sure…") that say nothing about the
// topic. Dropped only when enough words are left to stand on their own.
const LEADING_VERBS = new Set(
  ("get make use add create try set keep put let take give go see find check do run start stay " +
    "consider think ensure sure always never don't dont stop avoid").split(" ")
);

// Keep only the part of a title before an aside, e.g. "Be patient: Rarely does…" → "Be patient".
function mainClause(title: string): string {
  const cut = title.split(/\s*(?::|;|\s[-–—]\s|\(|\.\s)/)[0];
  return cut.trim().split(/\s+/).length >= 2 ? cut : title;
}

// Lowercase words with accents, emoji and punctuation removed ("robots.txt" → "robots", "txt").
function wordsOf(text: string): string[] {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9']+/g, " ")
    .split(" ")
    .map((w) => w.replace(/^'+|'+$/g, ""))
    .filter(Boolean);
}

// Turns any text into anchor form: lowercase letters, numbers and single hyphens.
export function toAnchor(text: string): string {
  return wordsOf(text)
    .map((w) => w.replace(/'/g, ""))
    .join("-")
    .replace(/-+/g, "-")
    .slice(0, MAX_ANCHOR_LENGTH)
    .replace(/^-+|-+$/g, "");
}

// A short anchor from a title: its main clause, without little words or a generic opening verb,
// cut to the first few meaningful words. "Get your products into gift guides and roundups" →
// "products-gift-guides-roundups".
export function anchorFromTitle(title: string): string {
  const all = wordsOf(mainClause(title));
  let words = all.filter((w) => !STOP_WORDS.has(w));
  while (words.length > 2 && LEADING_VERBS.has(words[0])) words = words.slice(1);
  const anchor = toAnchor(words.slice(0, MAX_WORDS).join(" "));
  return anchor || toAnchor(all.join(" ")) || "tip";
}

// Anchors that would clash with the old #tip-3 / #section-<id> links still supported on the page.
export function isReservedAnchor(anchor: string): boolean {
  return /^tip-\d+$/.test(anchor) || anchor.startsWith("section-");
}

// Makes an anchor unique on its page by adding -2, -3… when it's already taken.
export function uniqueAnchor(base: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  const wanted = isReservedAnchor(base) ? `${base}-x` : base;
  if (!used.has(wanted)) return wanted;
  const root = wanted.slice(0, MAX_ANCHOR_LENGTH - 4).replace(/-+$/, ""); // room for "-999"
  for (let n = 2; ; n++) if (!used.has(`${root}-${n}`)) return `${root}-${n}`;
}

// Final anchors for one guide page: the stored anchor, or one made from the title if a tip or
// section doesn't have one yet, made unique across the whole page (sections first, then tips in
// order). Used wherever a guide's tips are loaded, so the contents list and the tips always match.
export function resolveAnchors<S extends { title: string; anchor?: string | null }, T extends { title: string; anchor?: string | null }>(
  sections: S[],
  tips: T[]
): { sections: (S & { anchor: string })[]; tips: (T & { anchor: string })[] } {
  const taken = new Set<string>();
  const assign = <X extends { title: string; anchor?: string | null }>(item: X) => {
    const anchor = uniqueAnchor(item.anchor || anchorFromTitle(item.title), taken);
    taken.add(anchor);
    return { ...item, anchor };
  };
  const resolvedSections = sections.map(assign);
  return { sections: resolvedSections, tips: tips.map(assign) };
}
