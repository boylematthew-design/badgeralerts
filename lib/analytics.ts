// All visitor tracking rules live here: Google Analytics / Ads (two tags) & the Reddit pixel.
// components/Analytics.tsx loads the scripts; forms call trackLead(). Two rules decide whether
// anything may be sent, checked every time rather than once per visit:
//   1. Private pages are never tracked (PRIVATE_PATHS).
//   2. A browser with the "don't track me" flag is never tracked, on any page.

const ENV_GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// The second ID was created by Google Ads & is the one linked to it. Don't remove it while ads run.
export const GA_IDS: string[] = ENV_GA_ID ? [ENV_GA_ID, "G-TSQLNZGLTY"] : [];

export const REDDIT_PIXEL_ID = "a2_iy2syc81ienf";

// These & everything beneath them. The last three are here because emailed links to them can carry
// private codes in the address, which would otherwise be sent to Google & Reddit.
const PRIVATE_PATHS = ["/admin", "/dashboard", "/login", "/blog/admin", "/forgot-password", "/reset-password", "/unsubscribe"];

export function isPrivatePath(path: string): boolean {
  const clean = path.toLowerCase();
  return PRIVATE_PATHS.some((p) => clean === p || clean.startsWith(`${p}/`));
}

// The flag is only a preference saved in this browser. It gives no access to anything.
//   "1" = don't track. "0" = track, even while logged in as an admin (set by ?notrack=0).
const NOTRACK_KEY = "cw_notrack";
let memoryFlag: string | null = null; // used if the browser blocks localStorage

function readFlag(): string | null {
  try {
    return localStorage.getItem(NOTRACK_KEY) ?? memoryFlag;
  } catch {
    return memoryFlag;
  }
}

function writeFlag(value: "0" | "1") {
  memoryFlag = value;
  try {
    localStorage.setItem(NOTRACK_KEY, value);
  } catch {
    // Can't be remembered, but still applies until the page is reloaded.
  }
}

// ?notrack=1 / ?notrack=0 on any page.
export function applyNotrackParam() {
  const value = new URLSearchParams(window.location.search).get("notrack");
  if (value === "1" || value === "0") writeFlag(value);
}

// Only call once the server has confirmed the person is an admin. A fresh login always sets the
// flag; simply browsing /admin respects an earlier ?notrack=0, so tracking can be tested.
export function flagAdminBrowser({ freshLogin }: { freshLogin: boolean }) {
  if (freshLogin || readFlag() !== "0") writeFlag("1");
}

export function trackingBlocked(): boolean {
  return readFlag() === "1" || isPrivatePath(window.location.pathname);
}

type Gtag = (...args: unknown[]) => void;

// Call only after the server confirms the enquiry was accepted. Sends one event to each Google tag.
// Never pass anything the visitor typed.
export function trackLead(formName: string) {
  if (trackingBlocked()) return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", "generate_lead", {
    form_name: formName,
    page_path: window.location.pathname,
  });
}
