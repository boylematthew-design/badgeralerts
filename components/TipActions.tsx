"use client";

import { useEffect, useState, type ReactNode } from "react";
import { readDoneTips, saveDoneTip } from "@/lib/done-tips";

// Wraps a tip's body with a "Mark as done" tick box at the bottom. Ticking it folds the tip down to
// its title. The full text stays in the page's HTML for search engines & AI tools; it's only hidden
// on screen.

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;
function track(name: string, tipTitle: string) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, { tip_title: tipTitle });
}

export default function TipActions({ tipId, tipTitle, children }: { tipId: string; tipTitle: string; children: ReactNode }) {
  const [done, setDone] = useState(false);

  // Read after the page loads, so the server-rendered page always shows every tip in full.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readDoneTips().includes(tipId)) setDone(true);
  }, [tipId]);

  function toggleDone(next: boolean) {
    setDone(next);
    saveDoneTip(tipId, next);
    if (next) track("tip_done", tipTitle);
  }

  return (
    <>
      <div hidden={done}>{children}</div>
      <label className="tip-done">
        <input type="checkbox" checked={done} onChange={(e) => toggleDone(e.target.checked)} />
        {done ? "Done (untick to show the tip again)" : "Mark as done"}
      </label>
    </>
  );
}
